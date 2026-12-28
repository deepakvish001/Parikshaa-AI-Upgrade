import sys
import numpy as np


def visit_values(walks, S, gamma):
    first_sum, first_count = np.zeros(S), np.zeros(S)
    every_sum, every_count = np.zeros(S), np.zeros(S)
    for stalls, coins in walks:
        returns = np.empty(len(coins))
        g = 0.0
        for i in range(len(coins) - 1, -1, -1):
            g = coins[i] + gamma * g
            returns[i] = g
        seen, where = np.unique(stalls, return_index=True)
        first_sum[seen] += returns[where]
        first_count[seen] += 1
        fresh = np.append(True, stalls[1:] != stalls[:-1])
        every_sum += np.bincount(stalls[fresh], weights=returns[fresh], minlength=S)
        every_count += np.bincount(stalls[fresh], minlength=S)
    return first_sum / np.maximum(first_count, 1), every_sum / np.maximum(every_count, 1)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        S, E, gamma = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        walks = []
        for _ in range(E):
            n = int(data[at])
            stalls = np.array(data[at + 1:at + 1 + n], dtype=np.int64)
            coins = np.array(data[at + 1 + n:at + 1 + 2 * n], dtype=np.int64)
            at += 1 + 2 * n
            walks.append((stalls, coins))
        first, every = visit_values(walks, S, gamma)
        print(" ".join("%.6f" % x for x in first))
        print(" ".join("%.6f" % x for x in every))


main()
