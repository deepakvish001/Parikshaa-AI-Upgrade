import sys
import numpy as np


def five_entropies(T):
    def entropy(P):
        safe = np.where(P > 0, P, 1.0)
        return -(P * np.log2(safe)).sum(axis=1)

    P = T / T.sum(axis=(1, 2), keepdims=True)
    both = entropy(P.reshape(len(P), -1))
    weather = entropy(P.sum(axis=2))
    static = entropy(P.sum(axis=1))
    def inside(Q):
        w = Q.sum(axis=2, keepdims=True)
        R = Q / np.where(w > 0, w, 1.0)
        logs = np.log2(np.where(R > 0, R, 1.0))
        return -(R * logs).sum(axis=2).mean(axis=1)

    return np.stack([both, weather, static, inside(P), inside(P.transpose(0, 2, 1))], axis=1)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        s, r, c = (int(x) for x in data[at:at + 3])
        at += 3
        T = data[at:at + s * r * c].reshape(s, r, c).copy()
        at += s * r * c
        for row in five_entropies(T):
            out.append(" ".join("%.9f" % x for x in row))
    print("\n".join(out))


main()
