import sys
import numpy as np


def step(z):
    return (z >= 0).astype(np.float64)


def differ_network(k, pairs):
    m = len(pairs)
    W1 = np.zeros((k, 2 * m))
    W2 = np.zeros((2 * m, m))
    for j, (p, q) in enumerate(pairs):
        W1[p, 2 * j] += 1
        W1[q, 2 * j] -= 1
        W1[p, 2 * j + 1] -= 1
        W1[q, 2 * j + 1] += 1
        W2[2 * j:2 * j + 2, j] = 1
    b1 = np.full(2 * m, -0.5)
    b2 = np.full(m, -0.5)
    return W1, b1, W2, b2


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        k, m, n = (int(v) for v in data[at:at + 3])
        at += 3
        pairs = [(int(p), int(q)) for p, q in data[at:at + 2 * m].reshape(m, 2)]
        at += 2 * m
        X = data[at:at + n * k].reshape(n, k).astype(np.float64)
        at += n * k
        W1, b1, W2, b2 = (np.asarray(v, dtype=np.float64) for v in differ_network(k, pairs))
        h = b1.size
        if h > 2 * m or W1.shape != (k, h) or b1.shape != (h,) or W2.shape != (h, m) or b2.shape != (m,):
            print("wrong shapes")
            continue
        H = step(X @ W1 + b1)
        Y = step(H @ W2 + b2)
        print("\n".join(" ".join("1" if v else "0" for v in row) for row in Y))


main()
