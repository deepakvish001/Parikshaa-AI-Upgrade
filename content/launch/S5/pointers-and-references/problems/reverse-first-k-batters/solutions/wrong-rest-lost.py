import sys


def reverse_first_k(nxt, head, k):
    prev = 0
    cur = head
    for _ in range(k):
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    # BUG: no join. The old first batter keeps next = 0 from the first turn, so the batters
    # after the first k are cut off.
    return prev


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k, head = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        nxt = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        head = reverse_first_k(nxt, head, k)
        line = []
        cur = head
        while cur != 0:
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
