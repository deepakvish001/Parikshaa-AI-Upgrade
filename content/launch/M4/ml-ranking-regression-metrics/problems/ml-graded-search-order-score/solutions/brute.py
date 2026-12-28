import sys
import math


def dcg(grades, k):
    total = 0.0
    for place, g in enumerate(grades, 1):
        if place > k:
            break
        total += (2 ** g - 1) / math.log(place + 1, 2)
    return total


def order_score(scores, grades, k):
    out = []
    for s, g in zip(scores, grades):
        shown = sorted(range(len(s)), key=lambda c: (-s[c], c))
        real = dcg([g[c] for c in shown], k)
        ideal = dcg(sorted(g, reverse=True), k)
        out.append((real, real / ideal if ideal > 0 else 0.0))
    return out


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        q, m, k = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        scores = [[float(x) for x in data[at + i * m:at + i * m + m]] for i in range(q)]
        at += q * m
        grades = [[int(x) for x in data[at + i * m:at + i * m + m]] for i in range(q)]
        at += q * m
        for a, b in order_score(scores, grades, k):
            print("%.6f %.6f" % (a, b))


main()
