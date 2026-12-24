import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    up = [0, 0] + [int(x) for x in data[2:n + 1]]
    size = [0, 0] + [int(x) for x in data[n + 1:2 * n]]
    ends = [v for v in range(2, n + 1) if v not in up[2:]]
    best = 0
    for count in range(1, min(k, len(ends)) + 1):
        for chosen in itertools.combinations(ends, count):
            wet = set()
            for v in chosen:
                while v != 1:
                    wet.add(v)
                    v = up[v]
            best = max(best, sum(size[v] for v in wet))
    print(best)


import itertools

main()
