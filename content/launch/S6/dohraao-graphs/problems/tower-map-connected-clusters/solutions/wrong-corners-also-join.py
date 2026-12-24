import sys


def tower_clusters(grid):
    r, c = len(grid), len(grid[0])
    seen = [False] * (r * c)
    clusters = biggest = 0
    for start in range(r * c):
        if seen[start] or grid[start // c][start % c] != "#":
            continue
        clusters += 1
        seen[start] = True
        stack = [start]
        size = 0
        while stack:
            cell = stack.pop()
            size += 1  # viz: take
            i, j = divmod(cell, c)
            for a, b in ((i + 1, j), (i - 1, j), (i, j + 1), (i, j - 1), (i + 1, j + 1), (i + 1, j - 1), (i - 1, j + 1), (i - 1, j - 1)):
                if 0 <= a < r and 0 <= b < c and grid[a][b] == "#" and not seen[a * c + b]:
                    seen[a * c + b] = True
                    stack.append(a * c + b)
        biggest = max(biggest, size)
    return clusters, biggest


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    print(*tower_clusters(data[2:2 + r]))


main()
