import sys


def push_back(val, nxt, head, tail, v):
    # The pool: node i has value val[i] and next nxt[i]; node 0 is null.
    node = len(val)
    val.append(v)
    nxt.append(0)  # the new node is the last one: its next is null
    if head == 0:
        head = node  # viz: first
    else:
        nxt[tail] = node  # viz: link
    tail = node  # the tail always moves to the new node
    return head, tail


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
        head = tail = 0
        for i in range(n):
            head, tail = push_back(val, nxt, head, tail, int(data[pos + i]))
        pos += n
        length = 0
        line = []
        cur = head
        while cur != 0:
            length += 1
            line.append(val[cur])  # viz: walk
            cur = nxt[cur]
        out.append(str(length))
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
