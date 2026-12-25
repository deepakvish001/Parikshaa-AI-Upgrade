import sys


class Belt:
    def __init__(self, weights):
        self._weights = weights
        self._at = 0

    def more(self):
        return self._at < len(self._weights)

    def take(self):
        self._at += 1
        return self._weights[self._at - 1]


class PeekingBelt:
    def __init__(self, belt):
        self.belt = belt
        self.held = -1

    def peek(self):
        before = self.held
        if self.held == -1 and self.belt.more():
            self.held = self.belt.take()
        held = self.held
        slot = [held] if held != -1 else []
        return held

    def next(self):
        weight = self.peek()
        if self.belt.more():
            self.held = -1
        slot = []
        return weight

    def has_next(self):
        return self.held != -1 or self.belt.more()


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    scanner = PeekingBelt(Belt([int(x) for x in data[2:2 + n]]))
    for op in data[2 + n:2 + n + q]:
        if op == "peek":
            print(scanner.peek())
        elif op == "next":
            print(scanner.next())
        else:
            print(1 if scanner.has_next() else 0)


main()
