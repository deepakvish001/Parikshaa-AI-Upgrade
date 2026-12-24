import sys


def fewest_moves(board):
    # board is a list of strings. Return the fewest moves from S to T, or -1.
    r, c = len(board), len(board[0])
    grid = "".join(board)
    steps = [
        [(1, 0), (-1, 0), (0, 1), (0, -1)],
        [(1, 1), (1, -1), (-1, 1), (-1, -1)],
        [(2, 1), (2, -1), (-2, 1), (-2, -1), (1, 2), (1, -2), (-1, 2), (-1, -2)],
    ]
    d = [-1] * (3 * r * c)
    start = 3 * grid.index("S")
    d[start] = 0
    queue = [start]
    for state in queue:
        cell, style = divmod(state, 3)
        if grid[cell] == "T":
            return d[state]
        i, j = divmod(cell, c)
        for di, dj in steps[style]:
            x, y = i + di, j + dj
            if 0 <= x < r and 0 <= y < c and grid[x * c + y] != "#" and (style != 2 or grid[(i + int(di / 2)) * c + j + int(dj / 2)] != "#"):
                mark = grid[x * c + y]
                now = "WDH".index(mark) if mark in "WDH" else style
                nxt = 3 * (x * c + y) + now
                if d[nxt] < 0:
                    d[nxt] = d[state] + 1  # viz: move
                    queue.append(nxt)
    return -1


def main():
    data = sys.stdin.read().split()
    r = int(data[0])
    print(fewest_moves(data[2:2 + r]))


main()
