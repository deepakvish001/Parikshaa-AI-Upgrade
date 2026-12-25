import sys


def main():
    it = iter(map(int, sys.stdin.read().split()))
    rows = next(it)
    plot = [[next(it) for _ in range(5)] for _ in range(rows)]
    across = [sum(line) for line in plot]
    down = [sum(line[c] for line in plot) for c in range(5)]
    total = sum(across)
    for _ in range(next(it)):
        kind = next(it)
        if kind == 1:
            r, c, v = next(it) - 1, next(it) - 1, next(it)
            diff = v - plot[r][c]
            plot[r][c] = v
            across[r] += diff
            down[c] += diff
            total += diff
        elif kind == 2:
            print(across[next(it) - 1])
        elif kind == 3:
            print(down[next(it) - 1])
        else:
            print(total)
    print(total)


main()
