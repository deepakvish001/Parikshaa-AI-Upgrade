import sys
from collections import deque


def play_row(q, commands):
    row = deque()
    turned = False
    said = []
    for i in range(q):
        kind, x = commands[i]
        if kind == "A":
            if turned:
                row.appendleft(x)  # viz: add
            else:
                row.append(x)  # viz: add2
        elif kind == "F":
            turned = not turned  # viz: flip
        elif not row:
            said.append(-1)
        else:
            said.append(row.pop() if turned else row.popleft())  # viz: take
    return said


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    commands = []
    at = 1
    for _ in range(q):
        if data[at] == "A":
            commands.append(("A", int(data[at + 1])))
            at += 2
        else:
            commands.append((data[at], 0))
            at += 1
    for number in play_row(q, commands):
        print(number)


main()
