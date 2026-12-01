import sys

# The pool: node i has card number val[i] and next node nxt[i]; node 0 is null.
# head is the person at the counter, tail the last person in the line (0 when the line is empty).


def join(val, nxt, head, tail, v):
    node = len(val)
    val.append(v)
    nxt.append(0)  # the new person is the last one: next is null
    if head == 0:
        head = node  # the line was empty: the new person is also the first
    else:
        nxt[tail] = node
    tail = node  # viz: join
    return head, tail


def vip(val, nxt, head, tail, v):
    node = len(val)
    val.append(v)
    nxt.append(head)  # the new person stands in front of the old first person
    head = node  # viz: vip
    if tail == 0:
        tail = node  # the line was empty: the new person is also the last
    return head, tail


def serve(val, nxt, head, tail):
    # Returns the new head, the new tail and the card served (0 when the line is empty).
    if head == 0:
        return head, tail, 0
    node = head
    head = nxt[node]  # viz: serve
    if head == 0:
        tail = 0  # viz: reset
    return head, tail, val[node]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        q = int(data[pos])
        pos += 1
        val = [0]
        nxt = [0]
        head = tail = 0
        for _ in range(q):
            op = data[pos]
            if op == b"join":
                head, tail = join(val, nxt, head, tail, int(data[pos + 1]))
                pos += 2
            elif op == b"vip":
                head, tail = vip(val, nxt, head, tail, int(data[pos + 1]))
                pos += 2
            else:
                head, tail, got = serve(val, nxt, head, tail)
                out.append(str(got) if got != 0 else "empty")
                pos += 1
        line = []
        cur = head
        while cur != 0:
            line.append(val[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)) if line else "empty")
    sys.stdout.write("\n".join(out) + "\n")


main()
