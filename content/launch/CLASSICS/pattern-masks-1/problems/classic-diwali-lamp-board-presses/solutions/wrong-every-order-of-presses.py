import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    board = 0
    for i, ch in enumerate("".join(data[2:2 + r])):
        if ch == "1":
            board |= 1 << i
    n = r * c
    flips = []
    for cell in range(n):
        y, x = divmod(cell, c)
        flip = 1 << cell
        for a, b in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= a < r and 0 <= b < c:
                flip |= 1 << (a * c + b)
        flips.append(flip)
    best = [n + 1]

    def go(state, used, presses):
        if state == 0:
            best[0] = min(best[0], presses)
            return
        if presses + 1 >= best[0]:
            return
        for cell in range(n):
            if not used >> cell & 1:
                go(state ^ flips[cell], used | 1 << cell, presses + 1)

    go(board, 0, 0)
    print(best[0] if best[0] <= n else -1)


main()
