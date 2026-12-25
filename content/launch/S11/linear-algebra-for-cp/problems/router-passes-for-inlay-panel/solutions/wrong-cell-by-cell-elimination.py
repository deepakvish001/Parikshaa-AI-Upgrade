import sys


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    grid = [[int(c) for c in s] for s in data[2:2 + n]]
    passes = []
    for i in range(n):
        for j in range(m):
            if grid[i][j]:
                rows = [grid[r][j] for r in range(n)]
                cols = [grid[i][c] for c in range(m)]
                for r in range(n):
                    for c in range(m):
                        grid[r][c] ^= rows[r] & cols[c]
                passes.append((rows, cols))
    print(len(passes))
    for rows, cols in passes:
        print("".join(map(str, rows)), "".join(map(str, cols)))


main()
