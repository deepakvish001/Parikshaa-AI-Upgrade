import sys
import numpy as np


def step_back(kind, betas, t, clean, worn, scores):
    pass


def main():
    lines = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(lines[0])):
        kind, K, T, n = lines[at].split()
        n = int(n)
        betas = np.array(lines[at + 1].split(), dtype=np.float64)
        rows = np.array([s.split() for s in lines[at + 2:at + 2 + n]], dtype=np.float64)
        at += 2 + n
        t, clean, worn = rows[:, :3].astype(np.int64).T
        p, loss = step_back(kind, betas, t, clean, worn, rows[:, 3:])
        for row, one in zip(p, loss):
            print(" ".join("%.6f" % v for v in row) + " %.6f" % one)


main()
