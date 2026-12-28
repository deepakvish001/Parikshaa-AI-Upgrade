import sys
import math


def read_one(row):
    L = len(row)
    points = [(i + 1, math.log10(row[i])) for i in range(L) if row[i] > 0]
    if len(points) < 2:
        return 0.0, "silent", 0
    mx = sum(x for x, _ in points) / len(points)
    my = sum(y for _, y in points) / len(points)
    top = sum((x - mx) * (y - my) for x, y in points)
    g = -top / sum((x - mx) ** 2 for x, _ in points)
    seen_alive = False
    for i in range(L):
        if row[i] > 0:
            seen_alive = True
        elif seen_alive:
            return g, "dead", i + 1
    if row[0] == 0 or g * (L - 1) <= -3:
        return g, "vanishing", 0
    if g * (L - 1) >= 3:
        return g, "exploding", 0
    return g, "healthy", 0


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        runs, L = int(data[at]), int(data[at + 1])
        at += 2
        for _ in range(runs):
            g, word, layer = read_one([float(x) for x in data[at:at + L]])
            at += L
            print("%.8f %s %d" % (g + 0.0, word, layer))


main()
