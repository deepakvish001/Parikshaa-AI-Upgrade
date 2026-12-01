import sys


# Wrong: walks p steps from the dummy instead of p - 1, so prev lands ON position p
# and the box after it (position p + 1) is removed. When p is the last position,
# nothing is removed at all.
def delete_at(nxt, head, p):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    prev = dummy
    for _ in range(p):
        prev = nxt[prev]
    nxt[prev] = nxt[nxt[prev]]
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
            nxt[0] = 0
        pos += q
        line = []
        cur = head
        while cur != 0:
            line.append(val[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)) if line else "EMPTY")
    sys.stdout.write("\n".join(out) + "\n")


main()
