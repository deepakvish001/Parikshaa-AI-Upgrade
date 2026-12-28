import sys
import numpy as np


def corners(box):
    half = box[:, 2:] / 2
    return box[:, :2] - half, box[:, :2] + half


def giou_table(P, T):
    # GIoU of every row of P with every row of T
    (p0, p1), (t0, t1) = corners(P), corners(T)
    inner = np.minimum(p1[:, None], t1[None]) - np.maximum(p0[:, None], t0[None])
    outer = np.maximum(p1[:, None], t1[None]) - np.minimum(p0[:, None], t0[None])
    I = np.maximum(inner, 0).prod(axis=2)
    A = outer.prod(axis=2)
    U = (P[:, 2] * P[:, 3])[:, None] + (T[:, 2] * T[:, 3])[None] - I
    return I / U - (A - U) / A


def giou_grad(P, T):
    # derivative of the GIoU of row i of P with row i of T, for the numbers of P
    (p0, p1), (t0, t1) = corners(P), corners(T)
    inner = np.minimum(p1, t1) - np.maximum(p0, t0)
    outer = np.maximum(p1, t1) - np.minimum(p0, t0)
    meet = (inner > 0).all(axis=1)
    inner = np.where(meet[:, None], inner, 0.0)
    I, A = inner.prod(axis=1), outer.prod(axis=1)
    U = P[:, 2] * P[:, 3] + T[:, 2] * T[:, 3] - I
    # the derivative for the low edge (first) and the high edge (second) of each side
    d_in = np.stack(((p0 > t0) * -inner[:, ::-1], (p1 < t1) * inner[:, ::-1]))
    d_out = np.stack(((p0 < t0) * -outer[:, ::-1], (p1 > t1) * outer[:, ::-1]))

    def to_box(e):
        return np.concatenate((e[0] + e[1], (e[1] - e[0]) / 2), axis=1)

    dI, dA = to_box(d_in), to_box(d_out)
    dU = np.concatenate((np.zeros_like(p0), P[:, [3, 2]]), axis=1) - dI
    I, U, A = I[:, None], U[:, None], A[:, None]
    return (dI * U - I * dU) / U ** 2 + (dU * A - U * dA) / A ** 2


def pair(cost):
    Q, M = cost.shape
    rows = cost.T
    u, v = np.zeros(M), np.zeros(Q + 1)
    owner = np.full(Q + 1, -1)
    for j in range(M):
        owner[Q] = j
        at = Q
        dist = np.full(Q, np.inf)
        prev = np.full(Q, Q)
        done = np.zeros(Q + 1, dtype=bool)
        while owner[at] >= 0:
            done[at] = True
            i = owner[at]
            step = rows[i] - u[i] - v[:Q]
            better = ~done[:Q] & (step < dist)
            dist[better] = step[better]
            prev[better] = at
            nxt = int(np.argmin(np.where(done[:Q], np.inf, dist)))
            d = dist[nxt]
            u[owner[done]] += d
            v[done] -= d
            dist[~done[:Q]] -= d
            at = nxt
        while at != Q:
            owner[at] = owner[prev[at]]
            at = prev[at]
        owner[Q] = -1
    out = np.zeros(M, dtype=np.int64)
    for i in range(Q):
        if owner[i] >= 0:
            out[owner[i]] = i
    return out


def decoder_loss(scores, boxes, classes, truths, a, b, g, v0):
    K, S, Q, C = scores.shape
    top = scores.max(axis=3, keepdims=True)
    logp = scores - top - np.log(np.exp(scores - top).sum(axis=3, keepdims=True))
    p = np.exp(logp)
    D = max(1, sum(len(c) for c in classes))
    parts = np.zeros((K, 3))
    d_boxes = np.zeros(boxes.shape)
    goal = np.full((K, S, Q), C - 1)
    v = np.full((K, S, Q), float(v0))
    pairs = []
    for k in range(K):
        pairs.append([])
        for s in range(S):
            c, T = classes[s], truths[s]
            if len(c) == 0:
                pairs[k].append(np.zeros(0, dtype=np.int64))
                continue
            P = boxes[k, s]
            far = np.abs(P[:, None] - T[None]).sum(axis=2)
            near = giou_table(P, T)
            table = -a * p[k, s][:, c] + b * far - g * near
            take = np.zeros(len(c), dtype=np.int64)
            for j in range(len(c)):
                take[j] = int(np.argmin(table[:, j]))
                table[take[j]] = np.inf
            pairs[k].append(take)
            goal[k, s, take] = c
            v[k, s, take] = 1.0
            these = np.arange(len(c))
            parts[k, 1] += far[take, these].sum() / D
            parts[k, 2] += (1 - near[take, these]).sum() / D
            d_boxes[k, s, take] = (b * np.sign(P[take] - T) - g * giou_grad(P[take], T)) / D
    hit = np.take_along_axis(logp, goal[..., None], axis=3)[..., 0]
    low = v.sum(axis=(1, 2))
    parts[:, 0] = -(v * hit).sum(axis=(1, 2)) / low
    d_scores = p.copy()
    np.put_along_axis(d_scores, goal[..., None], np.take_along_axis(p, goal[..., None], axis=3) - 1, axis=3)
    d_scores *= a * (v / low[:, None, None])[..., None]
    return pairs, parts, d_scores, d_boxes


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []

    def show(row):
        out.append(" ".join("%.8f" % x for x in row))

    for _ in range(int(data[0])):
        K, S, Q, C = (int(x) for x in data[at:at + 4])
        a, b, g, v0 = (float(x) for x in data[at + 4:at + 8])
        at += 8
        classes, truths = [], []
        for _ in range(S):
            M = int(data[at])
            block = np.array(data[at + 1:at + 1 + 5 * M], dtype=np.float64).reshape(M, 5)
            at += 1 + 5 * M
            classes.append(block[:, 0].astype(np.int64))
            truths.append(block[:, 1:].copy())
        size = K * S * Q * (C + 5)
        block = np.array(data[at:at + size], dtype=np.float64).reshape(K, S, Q, C + 5)
        at += size
        pairs, parts, d_scores, d_boxes = decoder_loss(block[..., :C + 1].copy(), block[..., C + 1:].copy(), classes, truths, a, b, g, v0)
        for k in range(K):
            for s in range(S):
                out.append(" ".join(str(int(i)) for i in pairs[k][s]) or "-")
            moved = 0 if k == 0 else sum(int((pairs[k][s] != pairs[k - 1][s]).sum()) for s in range(S))
            out.append("%d %.8f %.8f %.8f" % (moved, parts[k][0], parts[k][1], parts[k][2]))
            show(d_scores[k].sum(axis=(0, 1)))
            show(d_boxes[k].sum(axis=(0, 1)))
        show([(np.asarray(parts) @ np.array([a, b, g])).sum(), np.sqrt((d_scores ** 2).sum()), np.sqrt((d_boxes ** 2).sum())])
    print("\n".join(out))


main()
