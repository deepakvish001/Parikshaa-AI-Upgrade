import sys


def main():
    data = sys.stdin.read().split()
    grid = data[2:]
    houses, plots = [], []
    for r, row in enumerate(grid):
        for c, ch in enumerate(row):
            if ch == "H":
                houses.append((r, c))
            elif ch == ".":
                plots.append((r, c))
    print(min((sum(abs(r - x) + abs(c - y) for x, y in houses) for r, c in plots), default=-1))


main()
