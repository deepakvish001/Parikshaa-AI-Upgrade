import sys
import numpy as np


def best_rows(fixed, mine, other, extra, count, lam):
    f = fixed.shape[1]
    shared = fixed.T @ fixed
    out = np.zeros((count, f))
    order = np.argsort(mine, kind="stable")
    other, extra = other[order], extra[order]
    cuts = np.searchsorted(mine[order], np.arange(count + 1))
    for r in range(count):
        a, b = cuts[r], cuts[r + 1]
        if a == b:
            continue
        F = fixed[other[a:b]]
        e = extra[a:b]
        out[r] = np.linalg.solve(shared + lam * (b - a) * np.eye(f) + (F.T * e) @ F, F.T @ (1.0 + e))
    return out


def learn_from_loans(who, what, times, people, alpha, lam, Q, sweeps):
    extra = alpha * times
    tools = len(Q)
    losses = []
    for _ in range(sweeps):
        P = best_rows(Q, who, what, extra, people, lam)
        Q = best_rows(P, what, who, extra, tools, lam)
        guess = (P[who] * Q[what]).sum(axis=1)
        loss = ((P.T @ P) * (Q.T @ Q)).sum()
        loss += ((1.0 + extra) * (1.0 - guess) ** 2 - guess ** 2).sum()
        loss += lam * ((P ** 2).sum() + (Q ** 2).sum())
        losses.append(loss)
    return P, Q, losses


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        people, tools, f, m = (int(x) for x in data[at:at + 4])
        alpha, lam, sweeps = float(data[at + 4]), float(data[at + 5]), int(data[at + 6])
        at += 7
        loans = np.array(data[at:at + 3 * m], dtype=np.int64).reshape(m, 3)
        at += 3 * m
        Q = np.array(data[at:at + tools * f], dtype=np.float64).reshape(tools, f)
        at += tools * f
        P, Q, losses = learn_from_loans(loans[:, 0], loans[:, 1], loans[:, 2], people, alpha, lam, Q, sweeps)
        out.append(" ".join("%.6f" % x for x in losses))
        for row in np.vstack((P, Q)).tolist():
            out.append(" ".join("%.6f" % (x + 0.0) for x in row))
    print("\n".join(out))


main()
