import sys
from collections import deque

# The turn order is a queue of tickets (player, stamp). A player who leaves is not searched for:
# their stamp is cleared, and their old ticket is thrown away later, when it reaches the front.
# Mistake: a yes/no mark instead of a stamp. When a player leaves and joins again,
# their old ticket counts as valid again, so they can get two turns in one round.
line = deque()
present = {}


def join_player(x):
    present[x] = True
    line.append((x, 0))


def leave_player(x):
    present[x] = False


def clean_front():
    while line and not present.get(line[0][0], False):
        line.popleft()


def take_turn():
    # The front player plays and goes to the back with the same ticket. Return them, or -1 if nobody is there.
    clean_front()
    if not line:
        return -1
    x, s = line.popleft()
    line.append((x, s))
    return x


def next_player():
    clean_front()
    return line[0][0] if line else -1


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    p = 1
    for _ in range(q):
        op = data[p]
        p += 1
        if op == b"J":
            join_player(int(data[p]))
            p += 1
        elif op == b"L":
            leave_player(int(data[p]))
            p += 1
        else:
            x = take_turn() if op == b"T" else next_player()
            out.append("EMPTY" if x == -1 else str(x))
    sys.stdout.write("\n".join(out) + ("\n" if out else ""))


main()
