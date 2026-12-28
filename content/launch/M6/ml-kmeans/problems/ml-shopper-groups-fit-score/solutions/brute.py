import sys
import math


def fit_score(shoppers, group):
    n = len(shoppers)
    scores = []
    for i in range(n):
        far = {}
        for j in range(n):
            if j != i:
                far.setdefault(group[j], []).append(math.dist(shoppers[i], shoppers[j]))
        own = far.pop(group[i], [])
        if not own or not far:
            scores.append(0.0)
            continue
        a = sum(own) / len(own)
        b = min(sum(v) / len(v) for v in far.values())
        scores.append(0.0 if max(a, b) == 0 else (b - a) / max(a, b))
    per = []
    for g in sorted(set(group)):
        mine = [s for s, h in zip(scores, group) if h == g]
        per.append(sum(mine) / len(mine))
    return sum(scores) / n, per


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d = int(data[at]), int(data[at + 1])
        at += 2
        shoppers = [[float(x) for x in data[at + i * d:at + i * d + d]] for i in range(n)]
        at += n * d
        mean, per = fit_score(shoppers, [int(x) for x in data[at:at + n]])
        at += n
        print("%.6f" % mean)
        print(" ".join("%.6f" % v for v in per))


main()
