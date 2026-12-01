import sys


def flip_stretch(nxt, n, head, l, r):
    dummy = n + 1
    nxt[dummy] = head
    before = dummy
    for _ in range(l - 1):
        before = nxt[before]
    first = nxt[before]
    prev = 0
    cur = first
    for _ in range(r - l):  # BUG: one round short, so the coach at position r is never turned
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    nxt[before] = prev
    nxt[first] = cur
    return nxt[dummy]


def main():
    data = sys.stdin.buffer.read().split()
    n, q, head = int(data[0]), int(data[1]), int(data[2])
    nxt = [0] * (n + 2)
    for i in range(1, n + 1):
        nxt[i] = int(data[2 + i])
    pos = 3 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        head = flip_stretch(nxt, n, head, l, r)
    line = []
    cur = head
    while cur != 0:
        line.append(cur)
        cur = nxt[cur]
    sys.stdout.write(" ".join(map(str, line)) + "\n")


main()
