import sys


def count_ways(grid):
    m = len(grid[0])
    ways = [0] * m
    ways[0] = 1
    for row in grid:
        for c in range(m):
            if row[c] == "#":
                ways[c] = 0  # viz: block
            elif c > 0:
                ways[c] = (ways[c] + ways[c - 1]) % 1000000007  # viz: add
    return ways[m - 1]


def main():
    data = sys.stdin.read().split()
    print(count_ways(data[2:]))


main()
