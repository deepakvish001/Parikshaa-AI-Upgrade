import sys
import math


def lonely_scores(rows, k):
    n = len(rows)
    near, radius = [], []
    for a in range(n):
        others = sorted((sum((p - q) ** 2 for p, q in zip(rows[a], rows[b])), b) for b in range(n) if b != a)
        limit = others[k - 1][0]
        near.append([(math.sqrt(s), b) for s, b in others if s <= limit])
        radius.append(math.sqrt(limit))
    room = []
    for a in range(n):
        mean = sum(max(radius[b], s) for s, b in near[a]) / len(near[a])
        room.append(mean if mean > 0 else 0.5)
    return [sum(room[a] / room[b] for _, b in near[a]) / len(near[a]) for a in range(n)]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        rows = [[int(v) for v in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        print(" ".join("%.6f" % v for v in lonely_scores(rows, k)))


main()
