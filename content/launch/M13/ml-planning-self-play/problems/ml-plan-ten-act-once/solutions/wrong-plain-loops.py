import sys
import numpy as np


def follow_runner(p, v, track, gust, grip, lam, sd0, keep, draws):
    T, H = len(track), draws.shape[2]
    track, gust, draws = track.tolist(), gust.tolist(), draws.tolist()
    mean = [0.0] * H
    pushes, places = [], []
    for t in range(T):
        spread = [sd0] * H
        goals = [track[min(t + k, T - 1)] for k in range(H)]
        for table in draws:
            ranked = []
            for j, row in enumerate(table):
                x, w, cost, plan = p, v, 0.0, []
                for k in range(H):
                    a = mean[k] + spread[k] * row[k]
                    if a > 1:
                        a = 1.0
                    elif a < -1:
                        a = -1.0
                    plan.append(a)
                    w = grip * w + a
                    x += w
                    cost += (x - goals[k]) ** 2 + lam * a * a
                ranked.append((cost, j, plan))
            ranked.sort()
            best = [plan for _, _, plan in ranked[:keep]]
            for k in range(H):
                column = [plan[k] for plan in best]
                mean[k] = sum(column) / keep
                spread[k] = (sum((c - mean[k]) ** 2 for c in column) / keep) ** 0.5
        v = grip * v + mean[0] + gust[t]
        p = p + v
        pushes.append(mean[0])
        places.append(p)
        mean = mean[1:] + [0.0]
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
