import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    p = [0, 0] + [int(x) for x in data[2:]]
    best = n
    for size in range(k + 1):
        for paged in itertools.combinations(range(2, n + 1), size):
            chosen = set(paged)
            need = [0] * (n + 1)
            waits = [[] for _ in range(n + 1)]
            worst = 0
            for v in range(n, 0, -1):
                waits[v].sort(reverse=True)
                for i, w in enumerate(waits[v]):
                    need[v] = max(need[v], i + 1 + w)
                if v == 1 or v in chosen:
                    worst = max(worst, need[v])
                else:
                    waits[p[v]].append(need[v])
            best = min(best, worst)
    print(best)


import itertools

main()
