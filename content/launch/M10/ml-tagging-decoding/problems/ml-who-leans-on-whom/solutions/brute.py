import sys
import itertools


def allowed(heads):
    n = len(heads)
    if heads.count(0) != 1:
        return False
    for m in range(1, n + 1):
        at, steps = m, 0
        while at != 0 and steps <= n:
            at = heads[at - 1]
            steps += 1
        if at != 0:
            return False
    arcs = [(min(h, m), max(h, m)) for m, h in enumerate(heads, 1)]
    return not any(a < c < b < d for a, b in arcs for c, d in arcs)


def main():
    data = sys.stdin.read().split()
    at = 1
    trees = {}
    for _ in range(int(data[0])):
        n = int(data[at])
        at += 1
        score = [[int(x) for x in data[at + i * (n + 1):at + (i + 1) * (n + 1)]] for i in range(n + 1)]
        at += (n + 1) ** 2
        if n not in trees:
            trees[n] = [h for h in itertools.product(range(n + 1), repeat=n) if allowed(h)]
        best = max(trees[n], key=lambda heads: sum(score[h][m] for m, h in enumerate(heads, 1)))
        print(sum(score[h][m] for m, h in enumerate(best, 1)))
        print(" ".join(map(str, best)))


main()
