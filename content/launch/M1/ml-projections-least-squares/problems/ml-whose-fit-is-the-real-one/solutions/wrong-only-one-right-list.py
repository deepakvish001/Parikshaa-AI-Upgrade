import sys
import numpy as np


def check_claims(A, y, claims):
    left = y[:, None] - A @ claims.T
    lean = A.T @ left
    size = np.sum(A * A, axis=0)
    size[size == 0] = 1.0
    drop = np.max(lean * lean / size[:, None], axis=0)
    best = np.linalg.lstsq(A, y, rcond=None)[0]
    right = np.max(np.abs(claims - best), axis=1) < 1e-4
    return right, np.where(right, 0.0, drop)


def main():
    data = sys.stdin.read().split()
    at = 1
    out = []
    for _ in range(int(data[0])):
        m, n, k = [int(x) for x in data[at:at + 3]]
        at += 3
        rows = np.array(data[at:at + m * (n + 1)], dtype=np.float64).reshape(m, n + 1)
        at += m * (n + 1)
        claims = np.array(data[at:at + k * n], dtype=np.float64).reshape(k, n)
        at += k * n
        right, saving = check_claims(rows[:, :n].copy(), rows[:, n].copy(), claims)
        for ok, s in zip(right, saving):
            out.append("%s %.6f" % ("yes" if ok else "no", s))
    print("\n".join(out))


main()
