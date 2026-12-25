import sys


class Board:
    def __init__(self):
        self.delays = []
        self.grace = 0

    def report(self, low):
        for d in self.delays:
            if d >= low + self.grace:
                yield d


def main():
    words = sys.stdin.read().split()[1:]
    board = Board()
    reports = []
    for op, text in zip(words[0::2], words[1::2]):
        value = int(text)
        if op == "add":
            board.delays.append(value)
        elif op == "grace":
            board.grace = value
        elif op == "make":
            reports.append(board.report(value))
        else:
            plan = reports[value - 1]
            if plan is None:
                print("used")
                continue
            reports[value - 1] = None
            listed = list(plan)
            print(len(listed), sum(listed), listed[0] if listed else -1)


main()
