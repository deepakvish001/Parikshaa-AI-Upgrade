import sys
from collections import deque

groups = deque()  # group sizes in line order, the first group at the left


def board_bus(c):
    # Groups board from the front while the whole front group fits; the first group that does not fit stops it.
    seats = c
    boarded = 0
    while groups and groups[0] <= seats:
        g = groups.popleft()
        seats -= g
        boarded += g  # viz: board
    return boarded  # viz: bus


def groups_left():
    return len(groups)


def main():
    data = sys.stdin.buffer.read().split()
    n, m = int(data[0]), int(data[1])
    groups.extend(int(x) for x in data[2:2 + n])
    out = []
    for j in range(m):
        out.append(str(board_bus(int(data[2 + n + j]))))
    out.append(str(groups_left()))
    sys.stdout.write("\n".join(out) + "\n")


main()
