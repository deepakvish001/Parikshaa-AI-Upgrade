import sys
import numpy as np


def predict_unseen(X, y, Z):
    return np.zeros(len(Z), dtype=int)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, q = (int(x) for x in data[at:at + 3])
        at += 3
        rows = np.array(data[at:at + n * (d + 1)], dtype=np.float64).reshape(n, d + 1)
        at += n * (d + 1)
        Z = np.array(data[at:at + q * d], dtype=np.float64).reshape(q, d)
        at += q * d
        answer = predict_unseen(rows[:, :-1], rows[:, -1].astype(np.int64), Z)
        print(" ".join(str(int(v)) for v in answer))


main()
