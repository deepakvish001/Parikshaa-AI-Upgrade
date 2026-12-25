import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    design = data[1:n + 1]
    parent = data[n + 1:]
    sets = [{x} for x in design]
    best = [1] * n
    for v in range(n - 1, 0, -1):
        p = parent[v - 1] - 1
        x = design[p]
        near = (x - 1 in sets[v]) + (x + 1 in sets[v])
        best[p] = max(best[p], best[v], 1 + near)
    print(*best)


main()
