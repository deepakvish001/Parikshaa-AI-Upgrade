import sys
from collections import defaultdict


def build_board(entries):
    inner = defaultdict(int)
    board = defaultdict(lambda: inner)
    for house, event, points in entries:
        board[house][event] += points
    return board


def points_of(board, house, event):
    return board.get(house, {}).get(event, 0)


def show(board):
    for house in sorted(board):
        cells = " ".join(f"{event}={board[house][event]}" for event in sorted(board[house]))
        print(f"{house}: {cells}")
    if not board:
        print("no entries")


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    entries = [(data[2 + 3 * i], data[3 + 3 * i], int(data[4 + 3 * i])) for i in range(n)]
    board = build_board(entries)
    show(board)
    start = 2 + 3 * n
    for i in range(q):
        print(points_of(board, data[start + 2 * i], data[start + 2 * i + 1]))
    show(board)


main()
