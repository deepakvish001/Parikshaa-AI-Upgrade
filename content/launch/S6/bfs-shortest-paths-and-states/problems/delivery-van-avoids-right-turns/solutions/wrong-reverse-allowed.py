import sys
from collections import deque


def fewest_right_turns(grid):
    # grid is a list of strings. Return the fewest right turns, or -1.
    r, c = len(grid), len(grid[0])
    flat = "".join(grid)
    start, end = flat.index("S"), flat.index("T")
    d = [10**9] * (4 * r * c)
    line = deque()
    for h in range(4):
        d[start * 4 + h] = 0
        line.append(start * 4 + h)
    while line:
        state = line.popleft()
        cell, h = divmod(state, 4)
        i, j = divmod(cell, c)
        for turn, price in ((0, 0), (3, 0), (1, 1), (2, 0)):
            nh = (h + turn) % 4
            x = i + (-1, 0, 1, 0)[nh]
            y = j + (0, 1, 0, -1)[nh]
            if 0 <= x < r and 0 <= y < c and flat[x * c + y] != "#":
                nxt = (x * c + y) * 4 + nh
                if d[state] + price < d[nxt]:
                    d[nxt] = d[state] + price  # viz: drive
                    if price:
                        line.append(nxt)
                    else:
                        line.appendleft(nxt)
    best = min(d[end * 4:end * 4 + 4])
    return best if best < 10**9 else -1


def main():
    data = sys.stdin.read().split()
    print(fewest_right_turns(data[2:]))


main()
