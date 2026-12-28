import sys
import numpy as np


def roll_steps(counts, dice):
    pass


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        V, n, L = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        size = (V + 1) * (V + 1)
        counts = np.array(data[at:at + size], dtype=np.int64).reshape(V + 1, V + 1)
        at += size
        dice = np.array(data[at:at + n * L], dtype=np.float64).reshape(n, L)
        at += n * L
        for r in roll_steps(counts, dice).tolist():
            print(*r)


main()
