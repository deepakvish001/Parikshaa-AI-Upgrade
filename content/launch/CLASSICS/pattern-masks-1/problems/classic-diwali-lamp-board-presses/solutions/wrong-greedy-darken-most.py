import sys


def main():
    data = sys.stdin.read().split()
    r, c = int(data[0]), int(data[1])
    board = 0
    for i, ch in enumerate("".join(data[2:2 + r])):
        if ch == "1":
            board |= 1 << i
    flips = []
    for cell in range(r * c):
        y, x = divmod(cell, c)
        flip = 1 << cell
        for a, b in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
            if 0 <= a < r and 0 <= b < c:
                flip |= 1 << (a * c + b)
        flips.append(flip)
    presses = 0
    while board:
        best = min(flips, key=lambda f: bin(board ^ f).count("1"))
        if bin(board ^ best).count("1") >= bin(board).count("1"):
            print(-1)
            return
        board ^= best
        presses += 1
    print(presses)


main()
