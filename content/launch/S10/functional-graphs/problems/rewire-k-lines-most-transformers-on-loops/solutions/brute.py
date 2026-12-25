import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    to = [x - 1 for x in data[2:]]
    best = 0
    for r in range(min(k, n) + 1):
        for chosen in itertools.combinations(range(n), r):
            for targets in itertools.product(range(n), repeat=r):
                g = to[:]
                for i, t in zip(chosen, targets):
                    g[i] = t
                safe = 0
                for v in range(n):
                    x = v
                    for _ in range(n):
                        x = g[x]
                        if x == v:
                            safe += 1
                            break
                best = max(best, safe)
    print(best)


import itertools

main()
