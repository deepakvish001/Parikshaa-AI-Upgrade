import sys


def swap_pairs(nxt, n, head):
    dummy = n + 1
    nxt[dummy] = head
    tail = dummy  # the last student of the part that is already done
    while nxt[tail] != 0 and nxt[nxt[tail]] != 0:
        a = nxt[tail]
        b = nxt[a]
        after = nxt[b]
        # BUG: the part already done is never linked to b. tail (the dummy, or the a of the
        # previous pair) keeps pointing to a, so every b, the new front of its pair, is lost.
        nxt[b] = a
        nxt[a] = after
        tail = a
    return nxt[dummy]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        v = [0] * (n + 2)
        for i in range(1, n + 1):
            v[i] = int(data[pos + i - 1])
        pos += n
        nxt = [0] * (n + 2)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = swap_pairs(nxt, n, head)
        line = []
        cur = head
        while cur != 0:
            line.append(v[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
