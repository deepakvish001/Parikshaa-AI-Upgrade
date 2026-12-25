import sys
from collections import deque


def main():
    data = iter(sys.stdin.read().split())
    q, k = int(next(data)), int(next(data))
    board = deque()
    total = 0
    for _ in range(q):
        op = next(data)
        if op.startswith("push"):
            x = int(next(data))
            out = -1
            if len(board) == k:
                out = board.popleft()
                total -= out
            if op == "pushleft":
                board.appendleft(x)
            else:
                board.append(x)
            total += x
            print(out)
        elif op == "total":
            print(total)
        elif not board:
            print(-1)
        else:
            x = board.popleft() if op == "popleft" else board.pop()
            total -= x
            print(x)


main()
