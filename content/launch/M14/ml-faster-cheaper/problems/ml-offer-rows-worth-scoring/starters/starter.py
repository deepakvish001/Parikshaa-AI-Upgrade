import sys
import numpy as np


def best_offers(items, queries, k):
    pass


def main():
    data = np.array(sys.stdin.buffer.read().split(), dtype=np.int64)
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, d, m, k = (int(v) for v in data[at:at + 4])
        at += 4
        items = data[at:at + n * d].reshape(n, d)
        at += n * d
        queries = data[at:at + m * d].reshape(m, d)
        at += m * d
        best, looked = best_offers(items, queries, k)
        for ids, c in zip(best, looked):
            out.append(" ".join(str(int(v)) for v in ids) + " " + str(int(c)))
    print("\n".join(out))


main()
