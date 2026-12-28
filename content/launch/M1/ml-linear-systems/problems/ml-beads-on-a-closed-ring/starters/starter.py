import sys
import numpy as np


def ring_levels(left, mid, right, F):
    return np.zeros(F.shape)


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
