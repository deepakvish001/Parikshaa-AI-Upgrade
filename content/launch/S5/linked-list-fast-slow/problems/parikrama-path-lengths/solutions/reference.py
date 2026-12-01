import sys


def tail_and_loop(nxt, s):
    # nxt[i] is the board after board i; 0 means the trail ends at an exit.
    # Returns (mu, lam): boards before the loop, and boards on the loop (lam = 0 if there is no loop).
    slow = s
    fast = s
    met = False
    # Floyd: slow moves 1 board, fast moves 2 boards.
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]  # viz: move
        if slow == fast:
            met = True
            break
    if not met:
        # No loop: every board on the trail is part of the approach.
        length = 0
        cur = s
        while cur != 0:
            length += 1
            cur = nxt[cur]
        return length, 0  # viz: noloop
    # Loop length: walk once round the loop from the meeting board.
    lam = 1
    cur = nxt[slow]
    while cur != slow:
        cur = nxt[cur]
        lam += 1  # viz: lap
    # Tail length: start one pointer lam boards ahead; when the gap is a whole loop they meet at the entry.
    ahead = s
    for _ in range(lam):
        ahead = nxt[ahead]
    behind = s
    mu = 0
    while behind != ahead:
        behind = nxt[behind]
        ahead = nxt[ahead]
        mu += 1  # viz: gap
    return mu, lam


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, s = int(data[pos]), int(data[pos + 1])
        pos += 2
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        mu, lam = tail_and_loop(nxt, s)
        out.append(f"{mu} {lam}")
    sys.stdout.write("\n".join(out) + "\n")


main()
