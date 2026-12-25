import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    pipes = [data[2 + 4 * i:6 + 4 * i] for i in range(m)]
    best = [-1] * n
    for chosen in combinations(pipes, n - 1):
        group = list(range(n + 1))
        fine = True
        for u, v, _, _ in chosen:
            a, b = group[u], group[v]
            if a == b:
                fine = False
                break
            group = [a if g == b else g for g in group]
        if fine:
            cost = sum(p[2] for p in chosen)
            k = sum(p[3] for p in chosen)
            if best[k] < 0 or cost < best[k]:
                best[k] = cost
    print(*best)


main()
