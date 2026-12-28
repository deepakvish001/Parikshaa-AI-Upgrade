import sys
import numpy as np


def steps_until_low(h, etas, eps):
    return 0, np.zeros(len(etas), dtype=np.int64)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q, eps = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        h = np.array(data[at:at + n], dtype=np.float64)
        at += n
        etas = np.array(data[at:at + q], dtype=np.float64)
        at += q
        best, counts = steps_until_low(h, etas, eps)
        print(int(best))
        print(*(int(k) for k in counts))


main()
