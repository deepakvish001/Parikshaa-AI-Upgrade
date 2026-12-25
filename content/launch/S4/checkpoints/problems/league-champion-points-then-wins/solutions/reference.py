import sys


def champion(n, grid):
    best = (-1, -1)
    team = 0
    for i in range(n):
        wins = grid[i].count("W")
        points = 3 * wins + grid[i].count("D")  # viz: row
        if (points, wins) > best:
            best = (points, wins)
            team = i + 1
    return team, best[0]


def main():
    data = sys.stdin.read().split()
    print(*champion(int(data[0]), data[1:]))


main()
