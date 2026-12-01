import sys


def delete_at(nxt, head, p):
    # nxt[i] is the next node of node i; node 0 is null.
    # The last slot of nxt is a spare node: a dummy in front of the head.
    dummy = len(nxt) - 1
    nxt[dummy] = head
    prev = dummy
    # Walk p - 1 steps: prev stops on the node just before position p.
    for _ in range(p - 1):
        prev = nxt[prev]  # viz: step
    gone = nxt[prev]
    nxt[prev] = nxt[gone]  # viz: unlink
    return nxt[dummy]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, q = int(data[pos]), int(data[pos + 1])
        pos += 2
        val = [0] * (n + 2)
        nxt = [0] * (n + 2)
        for i in range(1, n + 1):
            val[i] = int(data[pos + i - 1])
            nxt[i] = i + 1 if i < n else 0
        pos += n
        head = 1
        for j in range(q):
            head = delete_at(nxt, head, int(data[pos + j]))
        pos += q
        if head == 0:
            out.append("EMPTY")
            continue
        line = []
        cur = head
        while cur != 0:
            line.append(val[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
