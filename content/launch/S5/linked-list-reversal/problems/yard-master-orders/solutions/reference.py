import sys


def flip_stretch(nxt, n, head, l, r):
    # nxt[i] is the coach behind coach i (0 = none); slot n + 1 is spare and serves as a dummy in
    # front of the head. Reverse positions l..r (1-based) by relinking and return the new head.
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
    n, q, head = int(data[0]), int(data[1]), int(data[2])
    nxt = [0] * (n + 2)
    for i in range(1, n + 1):
        nxt[i] = int(data[2 + i])
    pos = 3 + n
    for _ in range(q):
        l, r = int(data[pos]), int(data[pos + 1])
        pos += 2
        head = flip_stretch(nxt, n, head, l, r)
    line = []
    cur = head
    while cur != 0:
        line.append(cur)
        cur = nxt[cur]
    sys.stdout.write(" ".join(map(str, line)) + "\n")


main()
