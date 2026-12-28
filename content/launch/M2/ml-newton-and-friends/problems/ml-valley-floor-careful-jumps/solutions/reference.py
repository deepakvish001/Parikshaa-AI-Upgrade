import sys
import numpy as np


def find_floor(A, b, c, x0, floor, share, tol, most):
    def height(x):
        return 0.5 * x @ (A @ x) - b @ x + 0.25 * np.sum(c * x ** 4)

    x = np.array(x0, dtype=np.float64)
    jumps = halvings = shifted = 0
    while jumps < most:
        g = A @ x - b + c * x ** 3
        if np.linalg.norm(g) <= tol:
            break
        H = A + np.diag(3 * c * x ** 2)
        e = np.linalg.eigvalsh(H)[0]
        if e < floor:
            H = H + (floor - e) * np.eye(len(x))
            shifted += 1
        s = np.linalg.solve(H, -g)
        here, down = height(x), g @ s
        t = 1.0
        while height(x + t * s) > here + share * t * down:
            t /= 2
            halvings += 1
        x = x + t * s
        jumps += 1
    return x, jumps, halvings, shifted


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        d, most = int(data[at]), int(data[at + 1])
        floor, share, tol = map(float, data[at + 2:at + 5])
        at += 5
        rows = np.array(data[at:at + (d + 3) * d], dtype=np.float64).reshape(d + 3, d)
        at += (d + 3) * d
        x, jumps, halvings, shifted = find_floor(rows[:d], rows[d], rows[d + 1], rows[d + 2], floor, share, tol, most)
        print(" ".join("%.9f" % v for v in x))
        print("%d %d %d" % (jumps, halvings, shifted))


main()
