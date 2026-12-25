import sys
from collections import deque
from itertools import product


def shortest(m, n, grid):
    if grid[0][0] == "#" or grid[m - 1][0] == "#":
        return -1
    dist = {(0, 0): 0}
    queue = deque([(0, 0)])
    while queue:
        r, c = queue.popleft()
        for a, b in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if 0 <= a < m and 0 <= b < n and grid[a][b] == "." and (a, b) not in dist:
                dist[a, b] = dist[r, c] + 1
                queue.append((a, b))
    return dist.get((m - 1, 0), -1)


def main():
    data = sys.stdin.read().split()
    m, n = int(data[0]), int(data[1])
    grid = [list(row) for row in data[2:2 + m]]
    smudged = [(r, c) for r in range(m) for c in range(n) if grid[r][c] == "?"]
    good = total = 0
    for choice in product(".#", repeat=len(smudged)):
        for (r, c), x in zip(smudged, choice):
            grid[r][c] = x
        length = shortest(m, n, grid)
        if length >= 0:
            good += 1
            total += length
    print(good % 1000000007, total % 1000000007)


main()
