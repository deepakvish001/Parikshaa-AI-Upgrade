import sys


class CartonReader:
    def __init__(self, rows):
        # rows[j] is the row of carton j; rows[0] is not used.
        self.rows = rows
        self.stack = [[1, 0]]
        self.depth(1)

    def depth(self, carton):
        return 1 + max((self.depth(-x) for x in self.rows[carton] if x < 0), default=0)

    def has_next(self):
        rows, stack = self.rows, self.stack
        while stack:
            carton, at = stack[-1]
            if at == len(rows[carton]):
                stack.pop()  # viz: close
            elif rows[carton][at] < 0:
                stack[-1][1] += 1
                stack.append([-rows[carton][at], 0])  # viz: open
            else:
                return True
        return False

    def next(self):
        if not self.has_next():
            return -1
        stack = self.stack
        carton, at = stack[-1]
        stack[-1][1] += 1
        book = self.rows[carton][at]  # viz: take
        return book

    def skip(self):
        if not self.has_next():
            return 0
        stack = self.stack
        gone = stack.pop()[0]  # viz: drop
        return 1


def main():
    data = iter(sys.stdin.read().split())
    m, q = int(next(data)), int(next(data))
    rows = [[]]
    for _ in range(m):
        t = int(next(data))
        rows.append([int(next(data)) for _ in range(t)])
    reader = CartonReader(rows)
    for _ in range(q):
        op = next(data)
        if op == "next":
            print(reader.next())
        elif op == "skip":
            print(reader.skip())
        else:
            print(1 if reader.has_next() else 0)


main()
