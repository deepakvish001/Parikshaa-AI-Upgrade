import sys


def treasure_moves(grid):
    # grid is a list of strings. Return the string of moves, or "-1".
    r, c = len(grid), len(grid[0])
    flat = "".join(grid)
    start, end = flat.index("S"), flat.index("T")
    d = [-1] * (r * c)
    d[end] = 0
    queue = [end]
    for u in queue:
        i, j = divmod(u, c)
        for v, ok in ((u + c, i + 1 < r), (u - c, i > 0), (u + 1, j + 1 < c), (u - 1, j > 0)):
            if ok and d[v] < 0 and flat[v] != "#":
                d[v] = d[u] + 1
                queue.append(v)
    if d[start] < 0:
        return "-1"
    at = start
    moves = []
    while at != end:
        i, j = divmod(at, c)
        for ch, v, ok in (("D", at + c, i + 1 < r), ("L", at - 1, j > 0), ("R", at + 1, j + 1 < c), ("U", at - c, i > 0)):
            if ok and d[v] == d[at] - 1:
                moves.append(ch)  # viz: move
                at = v
                break
    return "".join(moves)


def main():
    data = sys.stdin.read().split()
    print(treasure_moves(data[2:]))


main()
