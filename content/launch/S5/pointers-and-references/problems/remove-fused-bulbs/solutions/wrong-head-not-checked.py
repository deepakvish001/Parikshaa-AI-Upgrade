import sys


def remove_all(col, nxt, head, v):
    # BUG: starts at head and only ever checks the bulb AFTER prev, so the first bulb is never checked.
    prev = head
    while nxt[prev] != 0:
        cur = nxt[prev]
        if col[cur] == v:
            nxt[prev] = nxt[cur]
        else:
            prev = cur
    return head


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head, v = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        col = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        nxt = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        head = remove_all(col, nxt, head, v)
        line = []
        cur = head
        while cur != 0:
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)) if line else "EMPTY")
    sys.stdout.write("\n".join(out) + "\n")


main()
