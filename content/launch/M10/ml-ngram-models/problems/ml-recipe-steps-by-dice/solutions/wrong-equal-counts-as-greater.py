import sys
import numpy as np


def roll_steps(counts, dice):
    n, L = dice.shape
    V = counts.shape[0] - 1
    run = np.cumsum(counts, axis=1)
    total = run[:, -1]
    out = np.full((n, L), -1, dtype=np.int64)
    who = np.arange(n)
    row = np.full(n, V)
    for s in range(L):
        alive = total[row] > 0
        who, row = who[alive], row[alive]
        if len(who) == 0:
            break
        target = dice[who, s] * total[row]
        pick = np.argmax(run[row] >= target[:, None], axis=1)
        going = pick != V
        who, row = who[going], pick[going]
        out[who, s] = row
    return out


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
