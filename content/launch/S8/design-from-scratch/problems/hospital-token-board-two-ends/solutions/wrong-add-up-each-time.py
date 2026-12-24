import sys


class TokenBoard:
    def __init__(self, k):
        self.k = k
        self.ring = [0] * k
        self.head = 0
        self.held = 0
        self.sum = 0

    def push_left(self, x):
        out = -1
        if self.held == self.k:
            out = self.pop_right()
        self.head = (self.head - 1) % self.k
        self.ring[self.head] = x
        self.held += 1
        self.sum += x  # viz: left
        return out

    def push_right(self, x):
        out = -1
        if self.held == self.k:
            out = self.pop_left()
        place = (self.head + self.held) % self.k
        self.ring[place] = x
        self.held += 1
        self.sum += x  # viz: right
        return out

    def pop_left(self):
        if self.held == 0:
            return -1
        x = self.ring[self.head]
        self.head = (self.head + 1) % self.k
        self.held -= 1
        self.sum -= x  # viz: takeleft
        return x

    def pop_right(self):
        if self.held == 0:
            return -1
        x = self.ring[(self.head + self.held - 1) % self.k]
        self.held -= 1
        self.sum -= x  # viz: takeright
        return x

    def total(self):
        answer = 0
        for d in range(self.held):
            answer += self.ring[(self.head + d) % self.k]
        return answer  # viz: ask


def main():
    data = iter(sys.stdin.read().split())
    q, k = int(next(data)), int(next(data))
    board = TokenBoard(k)
    out = []
    for _ in range(q):
        op = next(data)
        if op == "pushleft":
            out.append(board.push_left(int(next(data))))
        elif op == "pushright":
            out.append(board.push_right(int(next(data))))
        elif op == "popleft":
            out.append(board.pop_left())
        elif op == "popright":
            out.append(board.pop_right())
        else:
            out.append(board.total())
    print(*out, sep="\n")


main()
