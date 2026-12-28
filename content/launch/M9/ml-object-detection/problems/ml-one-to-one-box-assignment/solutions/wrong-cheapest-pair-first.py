import sys
import numpy as np


def match_and_loss(logits, boxes, labels, truths, w_class, w_box, w_giou, w_empty):
    n, m = len(boxes), len(truths)
    logs = logits - logits.max(axis=1, keepdims=True)
    logs = logs - np.log(np.exp(logs).sum(axis=1, keepdims=True))
    far = np.abs(boxes[:, None] - truths[None]).sum(axis=2)
    a1, a2 = boxes[:, None, :2] - boxes[:, None, 2:] / 2, boxes[:, None, :2] + boxes[:, None, 2:] / 2
    b1, b2 = truths[None, :, :2] - truths[None, :, 2:] / 2, truths[None, :, :2] + truths[None, :, 2:] / 2
    common = np.maximum(np.minimum(a2, b2) - np.maximum(a1, b1), 0).prod(axis=2)
    union = (boxes[:, 2] * boxes[:, 3])[:, None] + (truths[:, 2] * truths[:, 3])[None] - common
    around = (np.maximum(a2, b2) - np.minimum(a1, b1)).prod(axis=2)
    gap = 1 - common / union + (around - union) / around
    cost = -w_class * np.exp(logs[:, labels]) + w_box * far + w_giou * gap

    flip = m <= n
    side, other = pair_up(cost.T if flip else cost)
    i, k = (other, side) if flip else (side, other)
    target = np.full(n, logits.shape[1] - 1)
    target[i] = labels[k]
    v = np.full(n, float(w_empty))
    v[i] = 1.0
    share = max(1, len(i))
    loss = w_class * (v * -logs[np.arange(n), target]).sum() / v.sum()
    loss += w_box * far[i, k].sum() / share + w_giou * gap[i, k].sum() / share
    return cost[i, k].sum(), loss


def pair_up(c):
    """The cheapest partners for all rows of c, which has at least as many columns as rows."""
    left = c.copy()
    picked = []
    for _ in range(len(c)):
        a, b = np.unravel_index(int(np.argmin(left)), left.shape)
        picked.append((int(a), int(b)))
        left[a, :] = np.inf
        left[:, b] = np.inf
    if len(c):
        return np.array([x[0] for x in picked]), np.array([x[1] for x in picked])
    r, s = c.shape
    row_price, col_price = np.zeros(r), np.zeros(s)
    owner = np.full(s, -1)
    for new in range(r):
        reach, back = np.full(s, np.inf), np.full(s, -1)
        done = np.zeros(s, dtype=bool)
        at, col, dist = new, -1, 0.0
        while True:
            step = dist + c[at] - row_price[at] - col_price
            better = ~done & (step < reach)
            reach[better] = step[better]
            back[better] = col
            col = int(np.argmin(np.where(done, np.inf, reach)))
            dist = reach[col]
            if owner[col] < 0:
                break
            done[col] = True
            at = owner[col]
        row_price[new] += dist
        row_price[owner[done]] += dist - reach[done]
        col_price[done] -= dist - reach[done]
        while col >= 0:
            before = back[col]
            owner[col] = owner[before] if before >= 0 else new
            col = before
    cols = np.flatnonzero(owner >= 0)
    return owner[cols], cols


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, c = (int(v) for v in data[at:at + 3])
        w = [float(v) for v in data[at + 3:at + 7]]
        at += 7
        left = np.array(data[at:at + n * (c + 5)], dtype=np.float64).reshape(n, c + 5)
        at += n * (c + 5)
        right = np.array(data[at:at + 5 * m], dtype=np.float64).reshape(m, 5)
        at += 5 * m
        res = match_and_loss(left[:, :c + 1].copy(), left[:, c + 1:].copy(), right[:, 0].astype(np.int64), right[:, 1:].copy(), *w)
        print("%.8f %.8f" % tuple(res))


main()
