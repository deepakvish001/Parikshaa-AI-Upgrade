import sys
from collections import deque


def serve_tokens(ops):
    front, back, served = deque(), deque(), []
    for kind, x in ops:
        if kind == "S":
            if front:
                served.append(front.popleft())
            elif back:
                served.append(back.popleft())
            else:
                served.append(-1)
            continue
        if kind == "J":
            back.append(x)
        else:
            front.append(x)
        while len(front) > len(back) + 1:
            back.appendleft(front.pop())
        while len(front) < len(back):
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
