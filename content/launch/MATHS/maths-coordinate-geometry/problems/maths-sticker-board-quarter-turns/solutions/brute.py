import sys


def main():
    data = [int(v) for v in sys.stdin.read().split()]
    n, cx, cy = data[:3]
    board = [[data[3 + 2 * i], data[4 + 2 * i]] for i in range(n)]
    for p, q in board:
        image = [cx + (q - cy), cy - (p - cx)]
        if image not in board:
            board.append(image)
    print(len(board) - n)


main()
