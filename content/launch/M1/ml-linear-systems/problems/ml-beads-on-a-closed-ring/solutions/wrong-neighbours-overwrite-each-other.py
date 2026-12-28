import sys
import numpy as np


def ring_levels(left, mid, right, F):
    n = len(mid)
    if n == 1:
        return F / (left[0] + mid[0] + right[0])
    if n < 60:
        T = np.zeros((n, n))
        at = np.arange(n)
        T[at, at] = mid
        T[at, at - 1] = left
        T[at, (at + 1) % n] = right
        return np.linalg.solve(T, F)
    a, d, c = left.tolist(), mid.astype(np.float64).tolist(), right.tolist()
    g = -d[0]
    d[0] -= g
    d[-1] -= a[0] * c[-1] / g
    R = np.column_stack((F, np.zeros(n)))
    R[0, -1] = g
    R[-1, -1] = c[-1]
    for i in range(1, n):
        f = a[i] / d[i - 1]
        d[i] -= f * c[i - 1]
        R[i] -= f * R[i - 1]
    R[-1] /= d[-1]
    for i in range(n - 2, -1, -1):
        R[i] = (R[i] - c[i] * R[i + 1]) / d[i]
    y, z = R[:, :-1], R[:, -1]
    e = a[0] / g
    s = (y[0] + e * y[-1]) / (1 + z[0] + e * z[-1])
    return y - np.outer(z, s)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.int64)
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        T = data[at:at + n * (k + 3)].reshape(n, k + 3)
        at += n * (k + 3)
        given = (T[:, 0].copy(), T[:, 1].copy(), T[:, 2].copy(), T[:, 3:].copy())
        X = ring_levels(*given)
        if not np.array_equal(np.column_stack(given), T):
            print("the inputs were changed")
        print("\n".join(" ".join("%.6f" % v for v in row) for row in X))


main()
