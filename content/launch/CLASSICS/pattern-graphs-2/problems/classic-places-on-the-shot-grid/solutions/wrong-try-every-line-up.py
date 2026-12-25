import sys
from itertools import permutations


def order_for(k, rules):
    for line in permutations(range(1, k + 1)):
        place = {x: i for i, x in enumerate(line)}
        if all(place[a] < place[b] for a, b in rules):
            return place
    return None


def main():
    data = sys.stdin.read().split()
    k, r, c = int(data[0]), int(data[1]), int(data[2])
    nums = [int(x) for x in data[3:]]
    pairs = [(nums[2 * i], nums[2 * i + 1]) for i in range(r + c)]
    row = order_for(k, pairs[:r])
    col = order_for(k, pairs[r:])
    if row is None or col is None:
        print(-1)
        return
    grid = [[0] * k for _ in range(k)]
    for x in range(1, k + 1):
        grid[row[x]][col[x]] = x
    for line in grid:
        print(*line)


main()
