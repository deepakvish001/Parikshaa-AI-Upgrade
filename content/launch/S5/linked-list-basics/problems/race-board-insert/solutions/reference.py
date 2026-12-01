import sys


def insert_sorted(tm, nxt, head, node):
    # tm[i] is the time of runner node i, nxt[i] the next node (0 = null).
    # The last slot of nxt is a spare node: a dummy in front of the head.
    dummy = len(nxt) - 1
    nxt[dummy] = head
    prev = dummy
    # Move past every runner whose time is <= the new time: ties stay ahead of the newcomer.
    while nxt[prev] != 0 and tm[nxt[prev]] <= tm[node]:
        prev = nxt[prev]  # viz: pass
    nxt[node] = nxt[prev]  # the new node points to the first slower runner (or null)
    nxt[prev] = node  # viz: link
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
        # The board as it is: nodes 1..n, already in order.
        for i in range(1, n + 1):
            bib[i], tm[i] = int(data[pos]), int(data[pos + 1])
            pos += 2
            nxt[i] = i + 1 if i < n else 0
        head = 1 if n > 0 else 0
        # The new runners: nodes n+1..n+q, inserted one by one.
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
