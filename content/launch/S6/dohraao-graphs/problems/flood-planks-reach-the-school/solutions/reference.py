import sys


def fewest_planks(grid, reach):
    r, c = len(grid), len(grid[0])
    big = 10**9
    best = [big] * (r * c)
    best[0] = 0
    now, planks = [0], 0
    while now:
        later = []
        for cell in now:
            if best[cell] < planks:
                continue
            i, j = divmod(cell, c)  # viz: open
            for a, b in ((1, 0), (-1, 0), (0, 1), (0, -1)):
                for d in range(1, reach + 1):
                    x, y = i + a * d, j + b * d
                    if not (0 <= x < r and 0 <= y < c):
                        break
                    cost = planks + (d > 1)
                    if grid[x][y] == "." and cost < best[x * c + y]:
                        best[x * c + y] = cost
                        (now if d == 1 else later).append(x * c + y)
        now, planks = later, planks + 1
    return best[-1] if best[-1] < big else -1


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    print(fewest_planks(data[3:3 + r], int(data[2])))


main()
