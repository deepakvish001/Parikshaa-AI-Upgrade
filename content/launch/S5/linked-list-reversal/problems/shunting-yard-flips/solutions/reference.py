import sys


def walk(nxt, start, steps):
    # Follows `steps` links from `start` and returns where it stops.
    for _ in range(steps):
        start = nxt[start]
    return start


def shunt(nxt, l, r, p):
    # nxt[i] is the coach after coach i (0 = none); slot 0 is the dummy, nxt[0] is the front coach.
    # Cuts out the coaches at places l..r, turns the piece around, and couples it after the p-th coach of the
    # rake that is left (p = 0: at the front).
    # 1. Cut. a is the coach just before the piece (the dummy when l = 1).
    a = walk(nxt, 0, l - 1)
    first = nxt[a]  # the piece's first coach; after the turn it is the piece's last
    prev = 0
    cur = first
    for _ in range(r - l + 1):
        after = nxt[cur]
        nxt[cur] = prev  # viz: turn
        prev = cur
        cur = after
    # Now prev is the piece's new first coach, nxt[first] = 0, and cur is the coach after the piece (or 0).
    nxt[a] = cur  # viz: cut
    # 2. Paste. The rake that is left is a proper chain from the dummy, so place p is simply p steps away.
    b = walk(nxt, 0, p)
    nxt[first] = nxt[b]
    nxt[b] = prev  # viz: paste


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, q, head = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        nxt[0] = head  # the dummy in front of the rake
        for _ in range(q):
            l, r, p = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            shunt(nxt, l, r, p)
        line = []
        cur = nxt[0]
        while cur != 0:
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
