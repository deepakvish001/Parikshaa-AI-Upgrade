import sys


def fewest_rolls(floor):
    # floor is a list of strings. Return the fewest rolls to stand on T with the lid up, or -1.
    r, c = len(floor), len(floor[0])
    grid = "".join(floor)
    steps = [(-1, 0), (0, 1), (1, 0), (0, -1)]
    d = [-1] * (5 * r * c)
    start = 5 * grid.index("S")
    d[start] = 0
    queue = [start]
    for state in queue:
        cell, lid = divmod(state, 5)
        if lid == 0 and grid[cell] == "T":
            return d[state]
        i, j = divmod(cell, c)
        for k, (di, dj) in enumerate(steps):
            x, y = i + di, j + dj
            if not (0 <= x < r and 0 <= y < c) or grid[x * c + y] == "#":
                continue
            side = 1 + k % 2
            new = side if lid == 0 else 0 if lid == side else lid
            nxt = 5 * (x * c + y) + new
            if d[nxt] < 0:
                d[nxt] = d[state] + 1  # viz: roll
                queue.append(nxt)
    return -1


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    print(fewest_rolls(data[2:2 + r]))


main()
