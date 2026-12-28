import sys
import numpy as np


def best_mix(A, y):
    m, n = A.shape
    Q, R = np.zeros((m, n)), np.zeros((n, n))
    for j in range(n):
        R[:j, j] = Q[:, :j].T @ A[:, j]
        w = A[:, j] - Q[:, :j] @ R[:j, j]
        R[j, j] = np.sqrt(w @ w)
        Q[:, j] = w / R[j, j]
    z = np.linalg.solve(R, Q.T @ y)
    return z, np.diag(R), np.linalg.norm(y - A @ z)
    T = np.column_stack([A, y])
    for j in range(n):
        v = T[j:, j].copy()
        size = np.sqrt(v @ v)
        alpha = size if v[0] < 0 else -size
        v[0] -= alpha
        T[j:, j:] -= np.outer(v, (v @ T[j:, j:]) * (2 / (v @ v)))
        T[j, j] = alpha
        T[j + 1:, j] = 0.0
    x = np.zeros(n)
    for i in range(n - 1, -1, -1):
        x[i] = (T[i, n] - T[i, i + 1:n] @ x[i + 1:]) / T[i, i]
    fresh = np.abs(np.diag(T[:n, :n]))
    rest = T[n:, n]
    return x, fresh, np.sqrt(rest @ rest)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n = int(data[at]), int(data[at + 1])
        at += 2
        rows = np.array(data[at:at + m * (n + 1)], dtype=np.float64).reshape(m, n + 1)
        at += m * (n + 1)
        x, fresh, left = best_mix(rows[:, :n].copy(), rows[:, n].copy())
        out.append(" ".join("%.6f" % v for v in np.asarray(x) + 0.0))
        out.append(" ".join("%.6f" % v for v in fresh))
        out.append("%.6f" % left)
    print("\n".join(out))


main()
