import sys
import math


def nudge(theta, seen, picks, points):
    k, d, n = len(theta), len(theta[0]), len(seen)
    total = 0.0
    grad = [[0.0] * d for _ in range(k)]
    for s, a, g in zip(seen, picks, points):
        score = [sum(w * x for w, x in zip(row, s)) for row in theta]
        for j in range(k):
            chance = 1.0 / sum(math.exp(min(700.0, other - score[j])) for other in score)
            if j == a:
                top = max(score)
                total += g * (score[a] - top - math.log(sum(math.exp(o - top) for o in score)))
                push = g - g * chance
            else:
                push = -g * chance
            for c in range(d):
                grad[j][c] += push * s[c] / n
    return total / n, grad


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        at += 3
        theta = [[float(x) for x in data[at + j * d:at + j * d + d]] for j in range(k)]
        at += k * d
        rows = [data[at + i * (d + 2):at + (i + 1) * (d + 2)] for i in range(n)]
        at += n * (d + 2)
        seen = [[float(x) for x in r[:d]] for r in rows]
        value, grad = nudge(theta, seen, [int(r[d]) for r in rows], [float(r[d + 1]) for r in rows])
        print("%.8f" % value)
        for row in grad:
            print(" ".join("%.8f" % x for x in row))


main()
