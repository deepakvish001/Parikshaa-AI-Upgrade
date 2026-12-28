import sys
import numpy as np


def check_guesses(P, Q, guess, u, r):
    B = len(r)
    return np.zeros(B, dtype=int), np.zeros(B, dtype=int), np.zeros(B)


def main():
    data = np.array(sys.stdin.read().split(), dtype=np.float64)
    at = 1
    for _ in range(int(data[0])):
        B, k, V = (int(x) for x in data[at:at + 3])
        at += 3
        size = (2 * k + 1) * V + 2 * k + 1
        block = data[at:at + B * size].reshape(B, size)
        at += B * size
        rows = block[:, :(2 * k + 1) * V].reshape(B, 2 * k + 1, V).astype(np.int64)
        rest = block[:, (2 * k + 1) * V:]
        kept, token, chance = check_guesses(rows[:, :k + 1], rows[:, k + 1:], rest[:, :k].astype(np.int64), rest[:, k:2 * k], rest[:, 2 * k])
        for b in range(B):
            print("%d %d %.6f" % (kept[b], token[b], chance[b]))


main()
