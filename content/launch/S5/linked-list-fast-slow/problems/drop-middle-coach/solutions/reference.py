import sys


def delete_middle(nxt, head):
    # nxt[i] is the coach behind coach i (0 = none); coaches are 1..n.
    # Slot n + 1 is a dummy coach in front of the first one, so removing the first coach needs no special case.
    dummy = len(nxt) - 1
    nxt[dummy] = head
    slow = dummy
    fast = head  # viz: start
    # slow starts one place behind fast's start, so it stops just BEFORE the first middle.
    while nxt[fast] != 0 and nxt[nxt[fast]] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]  # viz: move
    mid = nxt[slow]
    nxt[slow] = nxt[mid]  # viz: unlink
    return nxt[dummy]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        val = [0] * (n + 2)
        nxt = [0] * (n + 2)
        for i in range(1, n + 1):
            val[i] = int(data[pos + i - 1])
        pos += n
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = delete_middle(nxt, head)
        line = []
        cur = head
        while cur != 0:
            line.append(val[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)) if line else "empty")
    sys.stdout.write("\n".join(out) + "\n")


main()
