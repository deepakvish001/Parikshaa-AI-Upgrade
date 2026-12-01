import sys


def reverse_between(nxt, n, head, l, r):
    # nxt[i] is the student after student i (0 = none); slot n + 1 is spare and serves as a dummy
    # node in front of the head. Reverse positions l..r (1-based) and return the new head.
    dummy = n + 1
    nxt[dummy] = head
    before = dummy
    for _ in range(l - 1):
        before = nxt[before]
    first = nxt[before]
    prev = 0
    cur = first
    for _ in range(r - l + 1):
        after = nxt[cur]  # save the rest before this arrow is turned
        nxt[cur] = prev  # viz: flip
        prev = cur
        cur = after
    nxt[before] = prev  # viz: stitch
    nxt[first] = cur
    return nxt[dummy]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head, l, r = int(data[pos]), int(data[pos + 1]), int(data[pos + 2]), int(data[pos + 3])
        pos += 4
        v = [0] * (n + 2)
        for i in range(1, n + 1):
            v[i] = int(data[pos + i - 1])
        pos += n
        nxt = [0] * (n + 2)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = reverse_between(nxt, n, head, l, r)
        line = []
        cur = head
        while cur != 0:
            line.append(v[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
