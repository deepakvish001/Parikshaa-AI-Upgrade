import sys


SHAPES = [
    ((0, 0), (0, 1), (0, 2), (1, 0)), ((0, 0), (0, 1), (0, 2), (1, 2)),
    ((0, 0), (0, 1), (1, 0), (2, 0)), ((0, 0), (0, 1), (1, 1), (2, 1)),
    ((0, 0), (1, -2), (1, -1), (1, 0)), ((0, 0), (1, 0), (1, 1), (1, 2)),
    ((0, 0), (1, 0), (2, -1), (2, 0)), ((0, 0), (1, 0), (2, 0), (2, 1)),
]


def solve_small(h, w):
    # a best filling of a small tray, found by search
    cells = [[0] * w for _ in range(h)]
    count = h * w // 4 - (h * w % 8 == 4)

    def go(at, left, skip):
        while at < h * w and cells[at // w][at % w]:
            at += 1
        if left == 0 or at == h * w:
            return left == 0
        r, c = divmod(at, w)
        for shape in SHAPES:
            spots = [(r + a, c + b) for a, b in shape]
            if all(x < h and 0 <= y < w and cells[x][y] == 0 for x, y in spots):
                for x, y in spots:
                    cells[x][y] = left
                if go(at + 1, left - 1, skip):  # viz: piece
                    return True
                for x, y in spots:
                    cells[x][y] = 0
        return skip > 0 and go(at + 1, left, skip - 1)

    go(0, count, h * w - 4 * count)
    return cells


def pack_tray(n, m):
    # Return the tray as n rows: 0 for an empty square, else the number of its piece.
    tray = [[0] * m for _ in range(n)]
    if n == 1 or m == 1:
        return tray
    used = 0

    def stamp(block, top, left, turned):
        nonlocal used
        for x, row in enumerate(block):
            for y, v in enumerate(row):
                if v and turned:
                    tray[top + y][left + x] = used + v
                elif v:
                    tray[top + x][left + y] = used + v
        used += max(max(row) for row in block)

    if max(n, m) > 5:
        for i in range(0, n - 1, 2):
            for j in range(0, m - 3, 4):
                stamp([[2, 2, 2, 1], [2, 1, 1, 1]], i, j, False)
        return tray
    h, w = n, m
    if max(n, m) > 9:
        two, three = solve_small(2, 8), solve_small(3, 8)
    while w > 9:
        w -= 8
        at = 0
        while at < h:
            block = three if (h - at) % 2 else two
            stamp(block, at, w, False)
            at += len(block)
    while h > 9:
        h -= 8
        at = 0
        while at < w:
            block = three if (w - at) % 2 else two
            stamp(block, h, at, True)
            at += len(block)
    stamp(solve_small(h, w), 0, 0, False)
    return tray


def main():
    n, m = map(int, sys.stdin.read().split())
    tray = pack_tray(n, m)
    out = [str(max(max(row) for row in tray))]
    for row in tray:
        out.append(" ".join(map(str, row)))
    print("\n".join(out))


main()
