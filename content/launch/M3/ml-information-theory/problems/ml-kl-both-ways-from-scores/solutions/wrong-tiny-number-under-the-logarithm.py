import sys
import numpy as np


def two_gaps(A, B):
    def log_shares(S):
        S = S - S.max(axis=1, keepdims=True)
        E = np.exp(S)
        return np.log(E / E.sum(axis=1, keepdims=True) + 1e-12)

    log_p = log_shares(A)
    log_q = log_shares(B)
    apart = log_p - log_q
    first = (np.exp(log_p) * apart).sum(axis=1)
    second = (np.exp(log_q) * -apart).sum(axis=1)
    return first, second


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        A = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        B = np.array(data[at:at + n * k], dtype=np.float64).reshape(n, k)
        at += n * k
        first, second = two_gaps(A, B)
        for x, y in zip(first, second):
            out.append("%.9f %.9f" % (x, y))
    print("\n".join(out))


main()
