import sys


def main():
    from itertools import combinations
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    p = data[2::2]
    r = data[3::2]
    best = 0
    for size in range(1, min(n, k) + 1):
        for group in combinations(range(n), size):
            if all(b > a + r[a] for a, b in zip(group, group[1:])):
                best = max(best, sum(p[i] for i in group))
    print(best)


main()
