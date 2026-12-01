import sys


# Wrong: the walk stops at the first runner whose time is >= the new time (strict <),
# so a newcomer with the same time as runners already on the board goes in FRONT of them.
def insert_sorted(tm, nxt, head, node):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    prev = dummy
    while nxt[prev] != 0 and tm[nxt[prev]] < tm[node]:
        prev = nxt[prev]
    nxt[node] = nxt[prev]
    nxt[prev] = node
    return nxt[dummy]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, q = int(data[pos]), int(data[pos + 1])
        pos += 2
        m = n + q
        bib = [0] * (m + 2)
        tm = [0] * (m + 2)
        nxt = [0] * (m + 2)
        for i in range(1, n + 1):
            bib[i], tm[i] = int(data[pos]), int(data[pos + 1])
            pos += 2
            nxt[i] = i + 1 if i < n else 0
        head = 1 if n > 0 else 0
        for i in range(n + 1, m + 1):
            bib[i], tm[i] = int(data[pos]), int(data[pos + 1])
            pos += 2
            head = insert_sorted(tm, nxt, head, i)
        line = []
        cur = head
        while cur != 0:
            line.append(bib[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
