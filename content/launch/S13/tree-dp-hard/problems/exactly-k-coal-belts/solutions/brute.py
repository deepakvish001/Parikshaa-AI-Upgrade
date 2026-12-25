import sys
from itertools import combinations


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, k = data[0], data[1]
    sockets = data[2:n + 2]
    ends = [(i, p - 1) for i, p in enumerate(data[n + 2:2 * n + 1], 1)]
    tonnes = data[2 * n + 1:]
    best = -1
    for chosen in combinations(range(n - 1), k):
        used = [0] * n
        for t in chosen:
            for v in ends[t]:
                used[v] += 1
        if all(x <= y for x, y in zip(used, sockets)):
            best = max(best, sum(tonnes[t] for t in chosen))
    print(best)


main()
