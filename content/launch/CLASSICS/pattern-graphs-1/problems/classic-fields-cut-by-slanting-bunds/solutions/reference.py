import sys


def count_pieces(grid):
    n = len(grid)
    parent = list(range(4 * n * n))
    pieces = 4 * n * n

    def join(a, b):
        nonlocal pieces
        while parent[a] != a:
            parent[a] = parent[parent[a]]
            a = parent[a]
        while parent[b] != b:
            parent[b] = parent[parent[b]]
            b = parent[b]
        if a != b:
            parent[a] = b
            pieces -= 1

    for r in range(n):
        for c in range(n):
            base = 4 * (r * n + c)
            top, right, bottom, left = base, base + 1, base + 2, base + 3
            mark = grid[r][c]
            if mark != "\\":
                join(top, left)
                join(right, bottom)
            if mark != "/":
                join(top, right)
                join(bottom, left)
            if c + 1 < n:
                join(right, base + 4 + 3)
            if r + 1 < n:
                join(bottom, base + 4 * n)
            done = pieces  # viz: plot
    return pieces


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(count_pieces(data[1:1 + n]))


main()
