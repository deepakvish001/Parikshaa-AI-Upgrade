import sys
import numpy as np


def run_rounds(stalls, depots, rounds):
    k = len(depots)
    here = depots.copy()
    moves = 0
    for _ in range(rounds):
        dist = ((stalls[:, None, :] - here[None, :, :]) ** 2).sum(axis=2)
        gap = dist.min(axis=1)
        owner = np.argmax(dist <= gap[:, None] + 1e-9, axis=1)
        count = np.bincount(owner, minlength=k)
        after = here.copy()
        for j in np.unique(owner):
            after[j] = stalls[owner == j].mean(axis=0)
        gap = ((stalls - after[owner]) ** 2).sum(axis=1)
        for j in np.flatnonzero(count == 0):
            far = int(np.argmax(gap >= gap.max() - 1e-9))
            after[j] = stalls[far]
            gap[far] = -1.0
            moves += 1
        here = after
    return here, moves


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        n, d, k, rounds = (int(v) for v in data[at:at + 4])
        at += 4
        stalls = data[at:at + n * d].reshape(n, d)
        at += n * d
        depots = data[at:at + k * d].reshape(k, d)
        at += k * d
        here, moves = run_rounds(stalls, depots, rounds)
        for c in here:
            print(" ".join("%.6f" % v for v in c))
        print(int(moves))


main()
