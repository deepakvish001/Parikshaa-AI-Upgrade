import sys


class AutoStand:
    def __init__(self, s, w, stops):
        pass

    def book(self, t, start, end):
        # TODO: your code here
        return ""

    def where(self, t, a):
        # TODO: your code here
        return ""

    def earn(self, a):
        # TODO: your code here
        return ""


def main():
    data = iter(sys.stdin.read().split())
    s, k, w, q = (int(next(data)) for _ in range(4))
    stops = [int(next(data)) for _ in range(k)]
    app = AutoStand(s, w, stops)
    for _ in range(q):
        command = next(data)
        if command == "BOOK":
            t, start, end = int(next(data)), int(next(data)), int(next(data))
            print(app.book(t, start, end))
        elif command == "WHERE":
            t, a = int(next(data)), int(next(data))
            print(app.where(t, a))
        else:
            print(app.earn(int(next(data))))


main()
