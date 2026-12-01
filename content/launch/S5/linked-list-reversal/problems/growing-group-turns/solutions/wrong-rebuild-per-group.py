import sys


def turn_groups(nxt, n, head):
    start = 0  # position (0-based) where the current group begins
    size = 1
    while start < n:
        # SLOW: for every group, copies the WHOLE line into a list, reverses the group's slice, and writes
        # all n links back. About sqrt(2n) groups, each O(n): about 9 * 10^7 steps for n = 10^5.
        order = []
        cur = head
        while cur != 0:
            order.append(cur)
            cur = nxt[cur]
        cnt = min(size, n - start)
        if cnt == size or cnt % 2 == 0:
            order[start:start + cnt] = order[start:start + cnt][::-1]
        for a, b in zip(order, order[1:]):
            nxt[a] = b
        nxt[order[-1]] = 0
        head = order[0]
        start += size
        size += 1
    return head


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        nxt = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        head = turn_groups(nxt, n, head)
        line = []
        cur = head
        while cur != 0:
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
