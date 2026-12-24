import sys
from collections import OrderedDict


class BoardSlips:
    def __init__(self, capacity):
        self.capacity = capacity
        self.slips = OrderedDict()

    def look_up(self, book):
        slips = self.slips
        if book not in slips:
            return -1
        slips.move_to_end(book)  # viz: look
        return slips[book]

    def write(self, book, shelf):
        slips = self.slips
        if book in slips:
            slips.move_to_end(book)
        elif len(slips) == self.capacity:
            slips.popitem(last=False)
        slips[book] = shelf  # viz: write


def main():
    data = iter(sys.stdin.read().split())
    board = BoardSlips(int(next(data)))
    out = []
    for _ in range(int(next(data))):
        op, book = next(data), int(next(data))
        if op == "L":
            out.append(board.look_up(book))
        else:
            board.write(book, int(next(data)))
    print("\n".join(map(str, out)))


main()
