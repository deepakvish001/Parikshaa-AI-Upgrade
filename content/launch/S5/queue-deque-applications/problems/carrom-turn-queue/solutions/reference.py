import sys
from collections import deque

# The turn order is a queue of tickets (player, stamp). A player who leaves is not searched for:
# their stamp is cleared, and their old ticket is thrown away later, when it reaches the front.
# stamp[x] is the stamp of x's current ticket, or 0 if x is not in the line.
line = deque()
stamp = {}
clock = 0


def join_player(x):
    global clock
    clock += 1
    stamp[x] = clock
    line.append((x, clock))  # viz: join


def leave_player(x):
    stamp[x] = 0  # viz: leave


def clean_front():
    # Throw away tickets at the front that no longer belong to a player in the line.
    while line and stamp.get(line[0][0], 0) != line[0][1]:
        line.popleft()  # viz: skip


def take_turn():
    # The front player plays and goes to the back with the same ticket. Return them, or -1 if nobody is there.
    clean_front()
    if not line:
        return -1
    x, s = line.popleft()
    line.append((x, s))  # viz: turn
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
