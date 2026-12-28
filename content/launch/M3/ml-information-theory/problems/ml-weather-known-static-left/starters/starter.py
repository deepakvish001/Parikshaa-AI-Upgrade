import sys
import numpy as np


def five_entropies(T):
    pass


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
