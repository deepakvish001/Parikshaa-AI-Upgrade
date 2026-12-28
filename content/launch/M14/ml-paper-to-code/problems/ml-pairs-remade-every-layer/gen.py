import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import numpy as np

seed, t, size, kind = A[0], A[1], A[2], A[3]
g_ = np.random.default_rng(seed)


def table(p, P, cl, T, a, b, g):
    p0, p1, t0, t1 = P[:, None, :2] - P[:, None, 2:] / 2, P[:, None, :2] + P[:, None, 2:] / 2, T[None, :, :2] - T[None, :, 2:] / 2, T[None, :, :2] + T[None, :, 2:] / 2
    I = np.maximum(np.minimum(p1, t1) - np.maximum(p0, t0), 0).prod(2)
    E = (np.maximum(p1, t1) - np.minimum(p0, t0)).prod(2)
    U = (P[:, 2] * P[:, 3])[:, None] + (T[:, 2] * T[:, 3])[None] - I
    return -a * p[:, cl] + b * np.abs(P[:, None] - T[None]).sum(2) - g * (I / U - 1 + U / E)


def margin(cost):
    # how much worse the second best choice of pairs is: the cheapest cycle of exchanges
    Q, M = cost.shape
    if M == 0:
        return 1.0
    # best choice by adding one object at a time (Bellman-Ford over the present owners)
    take = []
    for j in range(M):
        n = len(take)
        free = [i for i in range(Q) if i not in take]
        dist = [cost[i, j] for i in take]
        back = [-1] * n
        for _ in range(n):
            for x in range(n):
                for y in range(n):
                    w = dist[x] + cost[take[y], x] - cost[take[x], x]
                    if w < dist[y] - 1e-13:
                        dist[y], back[y] = w, x
        ends = [(cost[free, j].min(), -1)] + [(dist[x] - cost[take[x], x] + cost[free, x].min(), x) for x in range(n)]
        _, x = min(ends)
        who = j if x < 0 else x
        new = free[int(np.argmin(cost[free, who]))]
        take.append(-1)
        while who != j:
            old = take[who]
            take[who] = new
            new = old
            who = j if back[who] < 0 else back[who]
        take[j] = new
    # w[x][y]: object x moves to the guess of y; the last node stands for the free guesses
    w = np.full((M + 1, M + 1), np.inf)
    free = [i for i in range(Q) if i not in take]
    for x in range(M):
        for y in range(M):
            if x != y:
                w[x, y] = cost[take[y], x] - cost[take[x], x]
        if free:
            w[x, M] = cost[free, x].min() - cost[take[x], x]
    w[M, :M] = 0
    for m in range(M + 1):
        w = np.minimum(w, w[:, m:m + 1] + w[m:m + 1, :])
    return float(np.diag(w).min())


out = [str(t)]
for i in range(t):
    k0 = str(g_.choice(["any", "crowd", "empty", "loud", "small"])) if kind == "mix" else kind
    full = kind in ("full", "herd")
    K, S, Q, C = (6, 4, size, 10) if kind == "full" else (6, 2, size, 3) if kind == "herd" else (int(g_.integers(1, 4)), int(g_.integers(1, 4)), int(g_.integers(1, size + 1)), int(g_.integers(1, 4)))
    a, b, g = [(1, 5, 2), (2, 5, 2), (1, 1, 1), (4, 1, 0.5), (3, 0, 2), (2, 2.5, 0)][int(g_.integers(3 if full or k0 != "any" else 6))]
    v0 = float(g_.choice([0.1, 0.1, 0.05, 0.4, 1]))
    out += ["%d %d %d %d" % (K, S, Q, C), "%g %g %g %g" % (a, b, g, v0)]
    truth = []

    def box(n, odd, near=None):
        # guesses take odd thousandths and true boxes even ones, so no edge and no number can agree
        c = g_.integers(5, 95, size=(n, 2)) * 10.0
        wh = g_.integers(2, 12 if k0 in ("small", "herd") else 50, size=(n, 2)) * 10.0
        if near is not None:
            c, wh = near[:, :2] * 1000 + g_.normal(size=(n, 2)) * 60, near[:, 2:] * 1000 * np.exp(g_.normal(size=(n, 2)) * 0.3)
        q = np.concatenate((np.clip(c, 0, 998), np.clip(wh, 12, 998)), axis=1)
        return (np.floor(q / 2) * 2 + odd) / 1000

    for s in range(S):
        M = min(Q, 30) if full else int(g_.integers(0, min(Q, 3) + 1))
        if k0 == "empty" and g_.random() < 0.7:
            M = 0
        if k0 == "crowd":
            M = min(Q, 3)
        T = box(M, 0)
        if k0 in ("crowd", "herd") and M > 1:
            T[:] = np.clip(T[0] + np.round(g_.normal(size=(M, 4)) * 20) * 0.002, 0.012, 0.998)
        truth.append((g_.integers(0, C, size=M), T))
        out.append(str(M))
        out += ["%d %.3f %.3f %.3f %.3f" % (c, *q) for c, q in zip(*truth[-1])]
    for k in range(K):
        for s in range(S):
            cl, T = truth[s]
            while True:
                P = box(Q, 1)
                if len(cl):
                    near = g_.random(Q) < 0.6
                    P = np.where(near[:, None], box(Q, 1, T[g_.integers(0, len(cl), size=Q)]), P)
                Z = np.round(g_.normal(size=(Q, C + 1)) * (300 if k0 == "loud" else 2), 2)
                Z = np.clip(Z, -900, 900)
                e = np.exp(Z - Z.max(1, keepdims=True))
                if len(cl) == 0 or margin(table(e / e.sum(1, keepdims=True), P, cl, T, a, b, g)) > 2e-5:
                    break
            out += [" ".join("%.2f" % v for v in z) + " " + " ".join("%.3f" % v for v in q) for z, q in zip(Z, P)]
print("\n".join(out))
