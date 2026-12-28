import sys
import math


def main():
    data = sys.stdin.read().split()
    n, d, classes, m = (int(x) for x in data[:4])
    at = 4
    old, labels = [], []
    for _ in range(n):
        old.append([float(x) for x in data[at:at + d]])
        labels.append(int(data[at + d]))
        at += d + 1
    new = [[float(x) for x in data[at + i * d:at + i * d + d]] for i in range(m)]
    low = [min(col) for col in zip(*old)]
    size = [(max(col) - min(col)) or 1.0 for col in zip(*old)]
    old = [[(x - a) / s for x, a, s in zip(r, low, size)] for r in old]
    new = [[(x - a) / s for x, a, s in zip(r, low, size)] for r in new]

    def far(p, q):
        return sum((x - y) ** 2 for x, y in zip(p, q))

    def best(gaps, heat):
        near = min(g for g, _ in gaps)
        vote = [0.0] * classes
        for g, y in gaps:
            power = (near - g) / heat
            if power > -40:
                vote[y] += math.exp(power)
        return vote.index(max(vote))

    heats = [0.0005, 0.002, 0.008, 0.02, 0.05, 0.2]
    right = [0] * len(heats)
    for i in range(n):
        gaps = [(far(old[i], old[j]), labels[j]) for j in range(n) if j != i]
        for k, heat in enumerate(heats):
            right[k] += best(gaps, heat) == labels[i]
    heat = heats[right.index(max(right))]
    print(*[best([(far(x, r), y) for r, y in zip(old, labels)], heat) for x in new])


main()
