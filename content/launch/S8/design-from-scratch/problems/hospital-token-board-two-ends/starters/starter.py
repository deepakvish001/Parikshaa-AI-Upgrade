import sys


class TokenBoard:
    def __init__(self, k):
        pass

    def push_left(self, x):
        return -1

    def push_right(self, x):
        return -1

    def pop_left(self):
        return -1

    def pop_right(self):
        return -1

    def total(self):
        return 0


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
