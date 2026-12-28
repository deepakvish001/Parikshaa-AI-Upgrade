import sys
import numpy as np


def score_endings(prompt, endings, E, u, Wq, Wk, Wv, U):
    pass


def main():
    data = sys.stdin.read().split()
    at = 0

    def take(k):
        nonlocal at
        at += k
        return data[at - k:at]

    def table(r, c):
        return np.array(take(r * c), dtype=np.float64).reshape(r, c)

    for _ in range(int(take(1)[0])):
        V, d, h, n, M = map(int, take(5))
        prompt = np.array(take(n), dtype=np.int64)
        endings = []
        for _ in range(M):
            m = int(take(1)[0])
            endings.append(np.array(take(m), dtype=np.int64))
        E, u = table(V, d), table(1, d)[0]
        Wq, Wk, Wv, U = table(d, h), table(d, h), table(d, h), table(h, V)
        for s in score_endings(prompt, endings, E, u, Wq, Wk, Wv, U):
            print("%.6f" % s)


main()
