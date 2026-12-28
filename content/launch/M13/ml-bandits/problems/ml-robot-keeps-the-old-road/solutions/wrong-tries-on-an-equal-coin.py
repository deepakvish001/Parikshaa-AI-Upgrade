import sys
import numpy as np


def first_best(estimate):
    return int(np.argmax(estimate >= estimate.max() - 1e-9))


def drive(points, coins, spare, eps, alpha):
    trips, roads = points.shape
    estimate = np.zeros(roads)
    count = np.zeros(roads, dtype=np.int64)
    taken = []
    earned = 0
    for t in range(trips):
        road = int(spare[t]) if coins[t] <= eps else first_best(estimate)
        x = points[t, road]
        count[road] += 1
        share = max(alpha, 1.0 / count[road])
        estimate[road] += share * (x - estimate[road])
        taken.append(road)
        earned += int(x)
    return taken, earned


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        eps, alpha = float(data[at + 2]), float(data[at + 3])
        at += 4
        points = np.array(data[at:at + n * k], dtype=np.int64).reshape(n, k)
        at += n * k
        coins = np.array(data[at:at + n], dtype=np.float64)
        at += n
        spare = np.array(data[at:at + n], dtype=np.int64)
        at += n
        taken, earned = drive(points, coins, spare, eps, alpha)
        print(" ".join(str(int(r)) for r in taken))
        print(int(earned))


main()
