import sys


def regroup(nxt, head):
    # nxt[i] is the student behind student i (0 = none); students are 1..n.
    # Two spare slots are dummy fronts: n + 1 for the odd line, n + 2 for the even line.
    n = len(nxt) - 3
    odd_dummy, even_dummy = n + 1, n + 2
    odd_tail, even_tail = odd_dummy, even_dummy
    cur = head
    pos = 1
    while cur != 0:
        if pos % 2 == 1:
            nxt[odd_tail] = cur
            odd_tail = cur  # viz: odd
        else:
            nxt[even_tail] = cur
            even_tail = cur  # viz: even
        cur = nxt[cur]
        pos += 1
    # Cut the even line, or its last student would still point into the old line.
    nxt[even_tail] = 0
    nxt[odd_tail] = nxt[even_dummy]  # viz: join
    return nxt[odd_dummy]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        val = [0] * (n + 3)
        nxt = [0] * (n + 3)
        for i in range(1, n + 1):
            val[i] = int(data[pos + i - 1])
        pos += n
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = regroup(nxt, head)
        line = []
        cur = head
        while cur != 0:
            line.append(val[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
