import sys


import math


def meet_spot(grid, speed):
    # grid: list of strings, speed: the speeds of A, B, C. Return [minutes, row, column] or [-1].
    rows, cols = len(grid), len(grid[0])
    flat = "".join(grid)
    dist = []
    for k, name in enumerate("ABC"):
        d = [-1] * len(flat)
        start = flat.index(name)
        d[start] = 0
        queue = [start]
        for x in queue:
            r, c = divmod(x, cols)
            for y, inside in ((x - cols, r > 0), (x + cols, r < rows - 1), (x - 1, c > 0), (x + 1, c < cols - 1)):
                if inside and d[y] < 0 and flat[y] != "#" and (speed[k] == 1 or flat[y] != "-"):
                    d[y] = d[x] + 1
                    queue.append(y)
        dist.append(d)
    best = None
    for i in range(len(flat)):
        steps = [dist[0][i], dist[1][i], dist[2][i]]  # viz: cell
        if min(steps) < 0:
            continue
        minutes = max(steps[k] / speed[k] for k in range(3))
        key = (minutes, sum(steps), i)
        if best is None or key < best:
            best = key  # viz: better
    if best is None:
        return [-1]
    return [math.ceil(best[0]), best[2] // cols + 1, best[2] % cols + 1]


def main():
    data = sys.stdin.read().split()
    speed = [int(x) for x in data[2:5]]
    print(*meet_spot(data[5:], speed))


main()
