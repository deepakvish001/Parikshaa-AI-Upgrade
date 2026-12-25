import sys


def dark_islands(grid):
    # grid is a list of strings of '.', '#', 'L'. Return (count, biggest).
    r, c = len(grid), len(grid[0])
    seen = [[0] * c for _ in range(r)]
    count, biggest = 0, 0
    for si in range(r):
        for sj in range(c):
            if grid[si][sj] == "." or seen[si][sj]:
                continue
            seen[si][sj] = 1
            stack = [(si, sj)]
            size, lit = 0, False
            while stack:
                i, j = stack.pop()
                size += 1  # viz: take
                if grid[i][j] == "L":
                    lit = True
                for a, b in ((i - 1, j), (i + 1, j), (i, j - 1), (i, j + 1), (i - 1, j - 1), (i - 1, j + 1), (i + 1, j - 1), (i + 1, j + 1)):
                    if 0 <= a < r and 0 <= b < c and grid[a][b] != "." and not seen[a][b]:
                        seen[a][b] = 1
                        stack.append((a, b))
            if not lit:
                count += 1
                biggest = max(biggest, size)
    return count, biggest


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    print(*dark_islands(data[2:2 + r]))


main()
