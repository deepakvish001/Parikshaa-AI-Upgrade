import sys


def count_routes(farm, jump):
    # farm[i] is row i: "." dry, "#" muddy. Return the number of ways modulo 10^9+7.
    m = len(farm[0])
    ways = []
    down = [0] * m
    for i, row in enumerate(farm):
        here = [0] * m
        side = 0
        for j in range(m):
            if j > jump:
                side -= here[j - jump - 1]
            if i > jump:
                down[j] -= ways[i - jump - 1][j]
            if row[j] == "#":
                side = 0
                down[j] = -sum(ways[k][j] for k in range(max(0, i - jump), i)) * 0
            if row[j] == ".":
                here[j] = 1 if i == 0 and j == 0 else (side + down[j]) % 1000000007
            side += here[j]
            down[j] += here[j]  # viz: patch
        ways.append(here)
    return ways[-1][-1]


def main():
    data = sys.stdin.read().split()
    n, jump = int(data[0]), int(data[2])
    print(count_routes(data[3:3 + n], jump))


main()
