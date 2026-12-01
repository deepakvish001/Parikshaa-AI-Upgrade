import sys


def reverse_chain(nxt, head):
    prev = 0
    cur = head
    while cur != 0:
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    return prev


def reorder_line(nxt, head):
    slow = head
    fast = head
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    second = nxt[slow]
    nxt[slow] = 0
    # BUG: the new head of the reversed half is thrown away. second still names the old first runner
    # of the second half, which is now its LAST runner (next = 0), so only that one runner is woven in.
    reverse_chain(nxt, second)
    first = head
    while second != 0:
        a_next = nxt[first]
        b_next = nxt[second]
        nxt[first] = second
        nxt[second] = a_next
        first = a_next
        second = b_next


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
        reorder_line(nxt, head)
        line = []
        cur = head
        while cur != 0:
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
