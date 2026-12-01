import sys


def remove_all(col, nxt, head, v):
    # col[i] is the colour of bulb i, nxt[i] the bulb after it (0 = none).
    # Index len(nxt) - 1 is a spare slot: a dummy bulb in front of the first one.
    dummy = len(nxt) - 1
    nxt[dummy] = head
    prev = dummy
    # Invariant: every bulb up to prev is kept; nxt[prev] is the first bulb not checked yet.
    while nxt[prev] != 0:
        cur = nxt[prev]
        if col[cur] == v:
            nxt[prev] = nxt[cur]  # viz: skip
        else:
            prev = cur  # viz: keep
    return nxt[dummy]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head, v = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        col = [0] * (n + 2)
        nxt = [0] * (n + 2)
        for i in range(1, n + 1):
            col[i] = int(data[pos + i - 1])
        pos += n
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = remove_all(col, nxt, head, v)
        if head == 0:
            out.append("EMPTY")
            continue
        line = []
        cur = head
        while cur != 0:
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
