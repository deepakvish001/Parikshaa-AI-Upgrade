import sys
import numpy as np


def inspect_slopes(loss, x, claimed, h, tol):
    point = np.array(x, dtype=np.float64)
    measured = np.zeros(len(point))
    for j in range(len(point)):
        old = point[j]
        point[j] = old + h
        up = loss(point)
        point[j] = old - h
        down = loss(point)
        point[j] = old
        measured[j] = (up - loss(point)) / h
    size = np.maximum(np.maximum(np.abs(claimed), np.abs(measured)), 0.001)
    errors = np.abs(claimed - measured) / size
    return errors, np.flatnonzero(errors > tol).tolist()


def make_loss(A, y, lam):
    def loss(x):
        return float(np.mean((A @ x - y) ** 2) + lam * np.sum(x ** 4))
    return loss


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        lam, h, tol = (float(v) for v in data[at + 2:at + 5])
        at += 5
        whole = not any("." in v for v in data[at:at + d])
        x = np.array([int(v) if whole else float(v) for v in data[at:at + d]])
        at += d
        numbers = np.array(data[at:at + d + n + n * d], dtype=np.float64)
        at += d + n + n * d
        loss = make_loss(numbers[d + n:].reshape(n, d), numbers[d:d + n], lam)
        before = x.copy()
        errors, wrong = inspect_slopes(loss, x, numbers[:d], h, tol)
        if not np.array_equal(before, x):
            print("x was changed")
            continue
        print(" ".join("%.6f" % v for v in errors))
        print(" ".join(str(int(v)) for v in [len(wrong)] + list(wrong)))


main()
