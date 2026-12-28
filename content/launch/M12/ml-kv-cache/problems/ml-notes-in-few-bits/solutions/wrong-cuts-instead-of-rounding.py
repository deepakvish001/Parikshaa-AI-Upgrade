import sys
import numpy as np


def few_bit_cache(Q, K, V, b):
    def store(M):
        lo = M.min(axis=1, keepdims=True)
        step = (M.max(axis=1, keepdims=True) - lo) / (2 ** b - 1)
        codes = np.floor((M - lo) / np.where(step > 0, step, 1.0) + 1e-9)
        return lo + codes * step

    def outputs(keys, values):
        n, d = keys.shape
        z = Q @ keys.T / np.sqrt(d)
        z[np.triu_indices(n, 1)] = -np.inf
        a = np.exp(z - z.max(axis=1, keepdims=True))
        return a @ values / a.sum(axis=1, keepdims=True)

    got = outputs(store(K), store(V))
    return got, np.abs(got - outputs(K, V)).max()


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, m, b = (int(x) for x in data[at:at + 4])
        at += 4
        tables = []
        for width in (d, d, m):
            tables.append(np.array(data[at:at + n * width], dtype=np.float64).reshape(n, width))
            at += n * width
        outputs, worst = few_bit_cache(tables[0], tables[1], tables[2], b)
        for row in outputs:
            print(" ".join("%.6f" % x for x in row))
        print("%.6f" % worst)


main()
