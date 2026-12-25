import sys
from collections import deque


def serve_tokens(ops):
    # ops: list of (kind, x); x is 0 for "S". Return the answers of the S events.
    front, back, served = deque(), deque(), []
    for kind, x in ops:
        if kind == "J":
            back.append(x)
        elif kind == "U":
            front.append(x)
        else:
            served.append(front.popleft() if front else back.popleft() if back else -1)
        if len(front) > len(back):
            back.appendleft(front.pop())
        elif len(front) + 1 < len(back):
            front.append(back.popleft())
    return served


def main():
    data = sys.stdin.read().split()
    ops, i = [], 1
    for _ in range(int(data[0])):
        if data[i] == "S":
            ops.append(("S", 0))
            i += 1
        else:
            ops.append((data[i], int(data[i + 1])))
            i += 2
    print(*serve_tokens(ops))


main()
