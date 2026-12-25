import sys


class Desk:
    def __init__(self):
        self.stack = []  # (books, run) of the days that can still stop a run

    def add_day(self, books):
        # Return the run of the day that has just arrived.
        stack = self.stack
        run = 1
        stack.append(books)
        run = 0
        for value in reversed(stack[-100:]):
            if value > books:
                break
            run += 1
        return run


def main():
    data = sys.stdin.read().split()
    desk = Desk()
    print(*[desk.add_day(int(x)) for x in data[1:]])


main()
