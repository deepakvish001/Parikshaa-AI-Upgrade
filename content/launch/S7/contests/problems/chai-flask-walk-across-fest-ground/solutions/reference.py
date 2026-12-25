import sys


def best_heat(grid, s, h):
    cols = len(grid[0])
    keep = [0] * cols
    used = [0] * cols
    keep[0] = s
    for row in grid:
        a, b = 0, 0
        for j in range(cols):
            d = row[j]
            x = keep[j] if keep[j] > a else a
            y = used[j] if used[j] > b else b
            a = min(h, x + d) if x > 0 and x + d > 0 else 0
            b = min(h, y + d) if y > 0 and y + d > 0 else 0
            b = max(b, x)
            keep[j], used[j] = a, b  # viz: cell
    best = max(keep[-1], used[-1])
    return best if best > 0 else -1


def main():
    data = sys.stdin.read().split()
    r, c, s, h = map(int, data[:4])
    grid = [[int(x) for x in data[4 + i * c:4 + (i + 1) * c]] for i in range(r)]
    print(best_heat(grid, s, h))


main()
