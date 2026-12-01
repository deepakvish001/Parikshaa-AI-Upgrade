import sys


def reverse_chain(nxt, head):
    # Turns every arrow of the chain from head around and returns the new head (0 = empty chain).
    prev = 0
    cur = head
    while cur != 0:
        after = nxt[cur]
        nxt[cur] = prev
        prev = cur
        cur = after
    return prev


def reorder_line(nxt, head):
    # nxt[i] is the runner after runner i (0 = none). Relinks the list into L1, Ln, L2, Ln-1, ...
    # 1. Middle: slow stops on the last runner of the first half (the first half has ceil(n / 2) runners).
    slow = head
    fast = head
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]
    second = nxt[slow]
    nxt[slow] = 0  # viz: cut
    # 2. Reverse the second half, so its first runner is the old last runner Ln.
    second = reverse_chain(nxt, second)
    # 3. Weave: one runner from the first half, then one from the reversed second half.
    first = head
    while second != 0:
        a_next = nxt[first]
        b_next = nxt[second]
        nxt[first] = second
        nxt[second] = a_next  # viz: weave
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
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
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
