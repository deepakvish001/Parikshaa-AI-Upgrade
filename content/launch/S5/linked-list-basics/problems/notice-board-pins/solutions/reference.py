import sys


def push_front(val, nxt, head, v):
    # The pool: node i has value val[i] and next nxt[i]; node 0 is null.
    # A new node takes the next free slot of the pool.
    node = len(val)
    val.append(v)
    nxt.append(head)  # the new node points to the old first node (0 if the list was empty)
    return node  # viz: push


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        val = [0]
        nxt = [0]
        head = 0
        for i in range(n):
            head = push_front(val, nxt, head, int(data[pos + i]))
        pos += n
        line = []
        cur = head
        while cur != 0:
            line.append(val[cur])  # viz: walk
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
