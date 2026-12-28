import sys
import numpy as np


def five_entropies(T):
    def entropy(P):
        with np.errstate(all="ignore"):
            return -(P * np.log2(P)).sum(axis=1)

    P = T / T.sum(axis=(1, 2), keepdims=True)
    both = entropy(P.reshape(len(P), -1))
    weather = entropy(P.sum(axis=2))
    static = entropy(P.sum(axis=1))
    return np.stack([both, weather, static, both - weather, both - static], axis=1)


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
            out.append(" ".join("%.6f" % x for x in row))
    print("\n".join(out))


main()
