import sys
import numpy as np


def best_stops(share, variances, K):
    T = len(share) - 1
    ratio = share / (1 - share)
    # squared error of the best clean guess on each day, summed over the pixels
    left = (variances / (1 + ratio[:, None] * variances)).sum(axis=1)
    cost = 0.5 * (ratio[None, :] - ratio[:, None]) * left[:, None]
    cost[np.triu_indices(T + 1)] = np.inf
    days = np.arange(T + 1)
    best = np.full(T + 1, np.inf)
    best[0] = 0.0
    plan = [T, 0]
    price = lambda p: sum(cost[a, b] for a, b in zip(p, p[1:]))
    for _ in range(K - 1):
        plan = min((sorted(plan + [d], reverse=True) for d in range(1, T) if d not in plan), key=price)
    return float(price(plan)), plan


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, D, K = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        share = np.array(data[at:at + T + 1], dtype=np.float64)
        at += T + 1
        variances = np.array(data[at:at + D], dtype=np.float64)
        at += D
        cost, plan = best_stops(share, variances, K)
        print("%.9f" % cost)
        print(*plan)


main()
