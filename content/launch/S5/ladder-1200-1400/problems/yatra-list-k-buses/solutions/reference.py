import sys


class Node:
    def __init__(self, val):
        self.val = val
        self.next = None


def split_into_buses(head, k):
    # Count the yatris once.
    n = 0
    p = head
    while p is not None:
        n += 1
        p = p.next
    base, extra = n // k, n % k  # every bus gets base; the first `extra` buses get one more
    parts = []
    cur = head
    for b in range(k):
        size = base + (1 if b < extra else 0)
        if size == 0:
            parts.append(None)  # an empty bus: the chain has run out
            continue
        parts.append(cur)
        for step in range(size - 1):
            cur = cur.next  # viz: walk
        nxt = cur.next  # save the rest before cutting
        cur.next = None  # viz: cut
        cur = nxt
    return parts


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    head = tail = None
    for i in range(n):
        node = Node(int(data[2 + i]))
        if head is None:
            head = node
        else:
            tail.next = node
        tail = node
    out = []
    for part in split_into_buses(head, k):
        vals = []
        p = part
        while p is not None:
            vals.append(str(p.val))
            p = p.next
        out.append(" ".join([str(len(vals))] + vals))
    sys.stdout.write("\n".join(out) + "\n")


main()
