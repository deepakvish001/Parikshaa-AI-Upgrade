import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    rows = [data[1 + 4 * i:5 + 4 * i] for i in range(n)]
    best = [10 ** 18] * n
    best[0] = 0
    changed = True
    while changed:
        changed = False
        for i, (walk, cost, low, high) in enumerate(rows):
            if walk >= 0:
                for a, b in ((i, i + 1), (i + 1, i)):
                    if best[a] + walk < best[b]:
                        best[b] = best[a] + walk
                        changed = True
            for j in range(low - 1, high):
                if best[i] + cost < best[j]:
                    best[j] = best[i] + cost
                    changed = True
    print(*[-1 if x == 10 ** 18 else x for x in best])


main()
