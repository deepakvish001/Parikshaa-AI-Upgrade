import sys
from collections import deque

groups = deque()  # group sizes in line order, the first group at the left


def board_bus(c):
    # Groups board from the front while the whole front group fits; the first group that does not fit stops it.
    # Mistake: a group that does not fit is skipped, and smaller groups behind it get on.
    seats = c
    boarded = 0
    stay = deque()
    while groups:
        g = groups.popleft()
        if g <= seats:
            seats -= g
            boarded += g
        else:
            stay.append(g)
    groups.extend(stay)
    return boarded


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
