import sys
import math


def spread(share, chance, points, b):
    square, mean_square = 0.0, 0.0
    for w, p, r in zip(share, chance, points):
        k = len(p)
        mean = [0.0] * k
        for a in range(k):
            for j in range(k):
                entry = (r[a] - b) * ((1.0 if j == a else 0.0) - p[j])
                square += w * p[a] * entry * entry
                mean[j] += w * p[a] * entry
        mean_square += sum(x * x for x in mean)
    return square - mean_square


def quietest(share, scores, points):
    if len(scores[0]) == 1:
        return 0.0, 0.0, 0.0
    chance = []
    for row in scores:
        up = [math.exp(z) for z in row]
        chance.append([u / sum(up) for u in up])
    left, mid, right = (spread(share, chance, points, b) for b in (-1.0, 0.0, 1.0))
    bend = (left + right) / 2 - mid
    best = (left - right) / 4 / bend
    return best, mid, spread(share, chance, points, best)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, k = int(data[at]), int(data[at + 1])
        at += 2
        share = [float(x) for x in data[at:at + m]]
        at += m
        cells = [float(x) for x in data[at:at + 2 * m * k]]
        at += 2 * m * k
        rows = [cells[i * k:i * k + k] for i in range(2 * m)]
        print("%.8f %.8f %.8f" % quietest(share, rows[:m], rows[m:]))


main()
