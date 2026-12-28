import sys
import math


def nudge(theta, seen, picks, points):
    n, k, d = len(seen), len(theta), len(theta[0])
    value = 0.0
    grad = [[0.0] * d for _ in range(k)]
    for i in range(n):
        s = seen[i]
        score = []
        for j in range(k):
            total = 0.0
            for c in range(d):
                total += theta[j][c] * s[c]
            score.append(total)
        top = max(score)
        up = [math.exp(x - top) for x in score]
        whole = sum(up)
        value += points[i] * (score[picks[i]] - top - math.log(whole))
        for j in range(k):
            change = -up[j] / whole
            if j == picks[i]:
                change += 1.0
            for c in range(d):
                grad[j][c] += points[i] * change * s[c]
    return value / n, [[g / n for g in row] for row in grad]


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
