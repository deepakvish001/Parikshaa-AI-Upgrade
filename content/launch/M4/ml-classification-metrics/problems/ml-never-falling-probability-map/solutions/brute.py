import sys
from fractions import Fraction


def never_falling_map(points, fraud, weight, queries):
    values = sorted(set(points))
    bad = [sum(w * y for x, y, w in zip(points, fraud, weight) if x == v) for v in values]
    all_ = [sum(w for x, w in zip(points, weight) if x == v) for v in values]
    k = len(values)
    g = []
    for i in range(k):
        best = Fraction(-1)
        for a in range(i + 1):
            low = min(Fraction(sum(bad[a:b + 1]), sum(all_[a:b + 1])) for b in range(i, k))
            best = max(best, low)
        g.append(best)
    chance = dict(zip(values, g))
    score = sum(w * (chance[x] - y) ** 2 for x, y, w in zip(points, fraud, weight)) / sum(weight)
    answers = []
    for q in queries:
        below = [v for v in values if v <= q]
        answers.append(float(chance[max(below) if below else values[0]]))
    return float(score), len(set(g)), answers


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m = data[at], data[at + 1]
        at += 2
        parts = []
        for size in (n, n, n, m):
            parts.append(data[at:at + size])
            at += size
        score, count, answers = never_falling_map(*parts)
        print("%.6f %d" % (score, count))
        print(" ".join("%.6f" % v for v in answers))


main()
