import sys
import heapq


class BusDesk:
    def __init__(self, n, w):
        pass

    def waiting(self):
        return 0

    def place(self, i):
        return 0

    def book(self, name, senior):
        # TODO: your code here
        return ""

    def cancel(self, i):
        # TODO: your code here
        return ""

    def status(self, i):
        # TODO: your code here
        return ""

    def at(self, k):
        # TODO: your code here
        return ""

    def report(self):
        # TODO: your code here
        return ""


def main():
    data = iter(sys.stdin.read().split())
    n, w, q = (int(next(data)) for _ in range(3))
    desk = BusDesk(n, w)
    for _ in range(q):
        command = next(data)
        if command == "BOOK":
            name = next(data)
            print(desk.book(name, int(next(data))))
        elif command == "CANCEL":
            print(desk.cancel(int(next(data))))
        elif command == "STATUS":
            print(desk.status(int(next(data))))
        elif command == "AT":
            print(desk.at(int(next(data))))
        else:
            print(desk.report())


main()
