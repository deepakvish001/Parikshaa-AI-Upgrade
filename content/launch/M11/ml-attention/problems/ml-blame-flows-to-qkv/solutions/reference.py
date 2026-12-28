import sys
import numpy as np


def share_blame(Q, K, V, allow, G):
    root = np.sqrt(Q.shape[1])
    S = np.where(allow, Q @ K.T / root, -np.inf)
    top = S.max(axis=1, keepdims=True)
    top = np.where(np.isfinite(top), top, 0.0)
    A = np.exp(S - top)
    total = A.sum(axis=1, keepdims=True)
    A = A / np.where(total > 0, total, 1.0)
    dV = A.T @ G
    dA = G @ V.T
    dS = A * (dA - (A * dA).sum(axis=1, keepdims=True))
    dQ = dS @ K / root
    dK = dS.T @ Q / root
    return dQ, dK, dV


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, m, d, p = (int(x) for x in data[at:at + 4])
        at += 4
        tables = []
        for rows, wide in ((n, d), (m, d), (m, p), (n, 0), (n, p)):
            if wide == 0:
                text = "".join(data[at:at + rows]).encode()
                tables.append((np.frombuffer(text, dtype=np.uint8) == 49).reshape(rows, m))
                at += rows
            else:
                tables.append(np.array(data[at:at + rows * wide], dtype=np.float64).reshape(rows, wide))
                at += rows * wide
        for got, like in zip(share_blame(*tables), tables):
            got = np.asarray(got, dtype=np.float64)
            if got.shape != like.shape:
                print("wrong shape", got.shape)
                return
            print("\n".join(" ".join("%.6f" % x for x in row) for row in got.tolist()))


main()
