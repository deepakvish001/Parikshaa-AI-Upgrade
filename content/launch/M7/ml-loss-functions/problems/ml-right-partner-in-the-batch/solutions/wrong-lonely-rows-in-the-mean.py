import sys
import numpy as np


def partner_loss(A, B, ida, idb, heat):
    def one_way(S, match):
        many = match.sum(axis=1)
        has = many > 0
        if not has.any():
            return 0.0, np.zeros_like(S)
        logp = S - S.max(axis=1, keepdims=True)
        logp = logp - np.log(np.exp(logp).sum(axis=1, keepdims=True))
        goal = match / np.maximum(many, 1)[:, None]
        slope = (np.exp(logp) - goal) * has[:, None] / has.sum()
        return -(goal * logp).sum() / len(has), slope * has.sum() / len(has)

    def through_length(g, unit, length):
        return (g - (g * unit).sum(axis=1, keepdims=True) * unit) / length

    la = np.sqrt((A ** 2).sum(axis=1, keepdims=True))
    lb = np.sqrt((B ** 2).sum(axis=1, keepdims=True))
    U, V = A / la, B / lb
    S = U @ V.T / heat
    match = (ida[:, None] == idb[None, :]).astype(np.float64)
    left, ga = one_way(S, match)
    right, gb = one_way(S.T, match.T)
    g = 0.5 * (ga + gb.T) / heat
    return 0.5 * (left + right), through_length(g @ V, U, la), through_length(g.T @ U, V, lb)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, dim, heat = int(data[at]), int(data[at + 1]), int(data[at + 2]), float(data[at + 3])
        at += 4
        ida = np.array(data[at:at + n], dtype=np.int64)
        at += n
        idb = np.array(data[at:at + m], dtype=np.int64)
        at += m
        A = np.array(data[at:at + n * dim], dtype=np.float64).reshape(n, dim)
        at += n * dim
        B = np.array(data[at:at + m * dim], dtype=np.float64).reshape(m, dim)
        at += m * dim
        loss, ga, gb = partner_loss(A, B, ida, idb, heat)
        print("%.8f" % loss)
        for table in (ga, gb):
            for row in table:
                print(" ".join("%.8f" % (v + 0.0) for v in row))


main()
