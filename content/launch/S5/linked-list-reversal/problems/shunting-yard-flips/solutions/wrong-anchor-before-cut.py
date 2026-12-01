import sys


def walk(nxt, start, steps):
    for _ in range(steps):
        start = nxt[start]
    return start


def shunt(nxt, l, r, p):
    # BUG: finds the coach to paste after BEFORE the piece is cut out, counting p in the old rake. That is right
    # when p < l, but for p >= l the place has moved: it lands len places too far, or inside the piece itself.
    b = walk(nxt, 0, p)
    a = walk(nxt, 0, l - 1)
    first = nxt[a]
    prev = 0
    cur = first
    for _ in range(r - l + 1):
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    nxt[a] = cur
    nxt[first] = nxt[b]
    nxt[b] = prev


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, q, head = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        nxt = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        nxt[0] = head
        for _ in range(q):
            l, r, p = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
            pos += 3
            shunt(nxt, l, r, p)
        line = []
        cur = nxt[0]
        for _ in range(n):  # print n coaches
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
