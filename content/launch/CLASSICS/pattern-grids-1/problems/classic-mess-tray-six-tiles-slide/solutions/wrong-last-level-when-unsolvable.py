import sys


def fewest_slides(board):
    # board has 6 numbers, row by row; 0 is the empty slot. Return the fewest slides, or -1.
    start = "".join(str(v) for v in board)
    near = ((1, 3), (0, 2, 4), (1, 5), (0, 4), (1, 3, 5), (2, 4))
    slides = {start: 0}
    queue = [start]
    for tray in queue:
        if tray == "123450":
            return slides[tray]
        z = tray.index("0")
        for y in near[z]:
            cells = list(tray)
            cells[z], cells[y] = cells[y], cells[z]
            after = "".join(cells)
            if after not in slides:
                slides[after] = slides[tray] + 1  # viz: slide
                queue.append(after)
    return slides[queue[-1]]


def main():
    board = [int(v) for v in sys.stdin.read().split()]
    print(fewest_slides(board))


main()
