import sys
from itertools import permutations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, r, q = data[:3]
    rules = [(data[3 + 2 * i], data[4 + 2 * i]) for i in range(r)]
    at = 3 + 2 * r
    actors = []
    for _ in range(q):
        k = data[at]
        actors.append(data[at + 1 : at + 1 + k])
        at += k + 1
    total = [0] * q
    for order in permutations(range(1, n + 1)):
        day = {s: i for i, s in enumerate(order)}
        if any(day[u] > day[v] for u, v in rules):
            continue
        for i, scenes in enumerate(actors):
            days = [day[s] for s in scenes]
            total[i] += max(days) - min(days) + 1
    print("\n".join(map(str, total)))


main()
