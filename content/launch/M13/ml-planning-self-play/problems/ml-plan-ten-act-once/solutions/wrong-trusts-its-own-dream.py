import sys
import numpy as np


def follow_runner(p, v, track, gust, grip, lam, sd0, keep, draws):
    T, (rounds, N, H) = len(track), draws.shape
    goals = np.append(track, np.full(H, track[-1]))
    mean = np.zeros(H)
    pushes, places = np.zeros(T), np.zeros(T)
    for t in range(T):
        sd = np.full(H, sd0)
        for table in draws:
            plans = np.clip(mean + sd * table, -1.0, 1.0)
            x, w, cost = np.full(N, p), np.full(N, v), np.zeros(N)
            for k in range(H):
                w = grip * w + plans[:, k]
                x = x + w
                cost += (x - goals[t + k]) ** 2 + lam * plans[:, k] ** 2
            best = plans[np.argsort(cost, kind="stable")[:keep]]
            mean = best.mean(axis=0)
            sd = best.std(axis=0)
        v = grip * v + mean[0]
        p = p + v
        drift = gust[t] if t == 0 else grip * drift + gust[t]
        away = drift if t == 0 else away + drift
        pushes[t], places[t] = mean[0], p + away
        mean = np.append(mean[1:], 0.0)
    return pushes, places


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        T, H, rounds, N, keep = [int(x) for x in data[at:at + 5]]
        grip, lam, sd0, p, v = [float(x) for x in data[at + 5:at + 10]]
        at += 10
        track = np.array(data[at:at + T], dtype=np.float64)
        gust = np.array(data[at + T:at + 2 * T], dtype=np.float64)
        at += 2 * T
        size = rounds * N * H
        draws = np.array(data[at:at + size], dtype=np.float64).reshape(rounds, N, H)
        at += size
        for row in follow_runner(p, v, track, gust, grip, lam, sd0, keep, draws):
            print(" ".join("%.6f" % x for x in row))


main()
