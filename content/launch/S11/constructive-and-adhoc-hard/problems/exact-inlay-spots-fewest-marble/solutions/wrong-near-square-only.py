import sys


def best_block(rows, cols, a, b, k):
    costs = []
    for height in range(a, rows + 1):
        q, r = divmod(k, height - a + 1)
        fits = q + b - 1 + (r > 0) <= cols
        costs.append(height * (q + b - 1) + (r + a - 1 if r else 0) if fits else rows * cols + 1)  # viz: try
    side = min(rows, a - 1 + max(1, int(k ** 0.5)))
    height = side if side >= a and costs[side - a] <= rows * cols else a + costs.index(min(costs))
    q, r = divmod(k, height - a + 1)
    return height, q + b - 1, r + a - 1 if r else 0


def lay_marble(n, m, a, b, k):
    # Return n strings of length m ('#' marble, '.' plain), or [] if k places are impossible.
    if k > max(0, n - a + 1) * max(0, m - b + 1):
        return []
    grid = [["."] * m for _ in range(n)]
    if k > 0:
        height, width, extra = best_block(n, m, a, b, k)
        cells = [(i, j) for i in range(height) for j in range(width)] + [(i, width) for i in range(extra)]
        for i, j in cells:
            grid[i][j] = "#"
    return ["".join(row) for row in grid]


def main():
    data = list(map(int, sys.stdin.read().split()))
    out = []
    for q in range(data[0]):
        grid = lay_marble(*data[1 + 5 * q:6 + 5 * q])
        out.extend(grid if grid else ["-1"])
    print("\n".join(out))


main()
