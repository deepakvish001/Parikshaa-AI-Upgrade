import sys


def reverse_in_groups(nxt, head, k):
    nxt[0] = head
    group_prev = 0
    while nxt[group_prev] != 0:
        # BUG: "turn the next group" without checking that it is full, so a short last group
        # is turned around too.
        first = nxt[group_prev]
        prev = first
        count = 0
        while prev != 0 and count < k:
            prev = nxt[prev]
            count += 1
        cur = first
        for _ in range(count):
            after = nxt[cur]
            nxt[cur] = prev
            prev = cur
            cur = after
        nxt[group_prev] = prev
        group_prev = first
    return nxt[0]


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
        head = reverse_in_groups(nxt, head, k)
        line = []
        cur = head
        while cur != 0:
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
