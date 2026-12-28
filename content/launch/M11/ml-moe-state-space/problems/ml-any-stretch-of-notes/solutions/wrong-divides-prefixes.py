import sys
import numpy as np


def play_stretches(A, b, notes, left, right, start):
    m = b.shape[1]
    P, v = [np.eye(m)], [np.zeros(m)]
    for j in notes:
        P.append(A[j] @ P[-1])
        v.append(A[j] @ v[-1] + b[j])
    P, v = np.array(P), np.array(v)
    back = np.linalg.pinv(P[left]) @ (start - v[left])[:, :, None]
    return (P[right] @ back)[:, :, 0] + v[right]


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        K, m, n, q = (int(x) for x in data[at:at + 4])
        at += 4
        size = K * (m + 1) * m
        keys = np.array(data[at:at + size], dtype=np.float64).reshape(K, m + 1, m)
        at += size
        notes = np.array(data[at:at + n], dtype=np.int64)
        at += n
        rows = np.array(data[at:at + q * (m + 2)], dtype=np.float64).reshape(q, m + 2)
        at += q * (m + 2)
        left, right = rows[:, 0].astype(np.int64), rows[:, 1].astype(np.int64)
        end = play_stretches(keys[:, :m].copy(), keys[:, m].copy(), notes, left, right, rows[:, 2:].copy())
        for row in np.asarray(end).reshape(q, m).tolist():
            out.append(" ".join("%.6f" % x for x in row))
    print("\n".join(out))


main()
