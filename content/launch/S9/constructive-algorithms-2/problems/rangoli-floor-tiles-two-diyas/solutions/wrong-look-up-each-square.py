import sys


def lay_tiles(r, c, r1, c1, r2, c2):
    # Return a list of r strings, or None.
    lamps = {(r1 - 1) * c + c1 - 1, (r2 - 1) * c + c2 - 1}
    if r == 1 or c == 1:
        path = list(range(r * c))
        low, high = min(lamps), max(lamps)
        if low % 2 or (high - low - 1) % 2 or (r * c - 1 - high) % 2:
            return None
    else:
        if (r * c) % 2 or (r1 + c1 + r2 + c2) % 2 == 0:
            return None
        flip = r % 2 == 1
        a, b = (c, r) if flip else (r, c)
        cells = [(0, j) for j in range(b)]
        for i in range(1, a):
            cols = range(b - 1, 0, -1) if i % 2 else range(1, b)
            cells += [(i, j) for j in cols]
        cells += [(i, 0) for i in range(a - 1, 0, -1)]
        path = [(j * c + i) if flip else (i * c + j) for i, j in cells]
        places = [path.index(cell) for cell in range(r * c)]
        cut = places[min(lamps)] + 1
        path = path[cut:] + path[:cut]
    board = ["*"] * (r * c)
    half = -1
    for cell in path:
        if cell in lamps:
            continue
        if half < 0:
            half = cell  # viz: open
            continue
        d = cell - half
        if d == 1 and c > 1:
            board[half], board[cell] = "R", "L"
        elif d == -1 and c > 1:
            board[half], board[cell] = "L", "R"
        elif d > 0:
            board[half], board[cell] = "D", "U"
        else:
            board[half], board[cell] = "U", "D"
        half = -1  # viz: tile
    return ["".join(board[i * c:(i + 1) * c]) for i in range(r)]


def main():
    answer = lay_tiles(*map(int, sys.stdin.read().split()))
    if answer is None:
        print("NO")
        return
    print("YES")
    print("\n".join(answer))


main()
