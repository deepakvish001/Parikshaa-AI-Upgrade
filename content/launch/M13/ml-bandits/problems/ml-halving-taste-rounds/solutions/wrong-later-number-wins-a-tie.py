import sys
import numpy as np


def taste_and_serve(table, means, budget, horizon):
    k = len(means)
    rounds, s = 0, k
    while s > 1:
        s = (s + 1) // 2
        rounds += 1
    alive = np.arange(k)
    totals = np.zeros(k, dtype=np.int64)
    plates = np.zeros(k, dtype=np.int64)
    used = 0
    while len(alive) > 1:
        n = budget // (len(alive) * rounds)
        totals[alive] += table[alive, used:used + n].sum(axis=1)
        plates[alive] += n
        used += n
        keep = (len(alive) + 1) // 2
        order = np.argsort(totals[alive], kind="stable")[::-1]
        alive = np.sort(alive[order[:keep]])
    winner = int(alive[0])
    plates[winner] += horizon - plates.sum()
    regret = float(((means.max() - means) * plates).sum())
    return winner, plates, regret


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, c, budget, horizon = (int(x) for x in data[at:at + 4])
        at += 4
        table = np.array(data[at:at + k * c], dtype=np.int64).reshape(k, c)
        at += k * c
        means = np.array(data[at:at + k], dtype=np.float64)
        at += k
        winner, plates, regret = taste_and_serve(table, means, budget, horizon)
        print("%d %.6f" % (winner, regret))
        print(" ".join(str(int(x)) for x in plates))


main()
