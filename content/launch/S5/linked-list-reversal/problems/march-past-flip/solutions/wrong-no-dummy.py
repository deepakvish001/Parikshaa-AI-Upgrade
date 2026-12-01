import sys


def reverse_between(nxt, n, head, l, r):
    # No dummy: before = 0 means "there is no student before position l".
    before = 0
    first = head
    for _ in range(l - 1):
        before = first
        first = nxt[first]
    prev = 0
    cur = first
    for _ in range(r - l + 1):
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    if before != 0:
        nxt[before] = prev
    nxt[first] = cur
    # BUG: when l = 1 the head itself changed to prev, but the old head is returned, so the
    # printed line starts at the student who is now r-th.
    return head


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head, l, r = int(data[pos]), int(data[pos + 1]), int(data[pos + 2]), int(data[pos + 3])
        pos += 4
        v = [0] + [int(x) for x in data[pos:pos + n]] + [0]
        pos += n
        nxt = [0] + [int(x) for x in data[pos:pos + n]] + [0]
        pos += n
        head = reverse_between(nxt, n, head, l, r)
        line = []
        cur = head
        while cur != 0:
            line.append(v[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
