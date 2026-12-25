import sys
from itertools import combinations


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[:2]
    rods = [tuple(data[3 + 3 * i : 6 + 3 * i]) for i in range(m)]
    frames = 0
    for chosen in combinations(rods, n - 1):
        if sum(c for _, _, c in chosen) % 2:
            continue
        group = list(range(n + 1))
        good = True
        for u, v, _ in chosen:
            while group[u] != u:
                u = group[u]
            while group[v] != v:
                v = group[v]
            if u == v:
                good = False
                break
            group[u] = v
        frames += good
    print(frames % 998244353)


main()
