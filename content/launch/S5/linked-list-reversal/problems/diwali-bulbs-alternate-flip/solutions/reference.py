import sys


def flip_alternate(nxt, head, k):
    # nxt[i] is the bulb after bulb i (0 = none). Groups of k from the front: group 1 is flipped, group 2 kept,
    # group 3 flipped, and so on. A short last group follows the same turn. Slot 0 is the dummy before bulb 1.
    nxt[0] = head
    group_prev = 0  # the last bulb before the current group
    flip = True
    while nxt[group_prev] != 0:
        if flip:
            first = nxt[group_prev]  # the group's old first bulb, its last after the flip
            prev = 0
            cur = first
            count = 0
            while cur != 0 and count < k:  # a short group is flipped too
                after = nxt[cur]
                nxt[cur] = prev  # viz: turn
                prev = cur
                cur = after
                count += 1
            nxt[group_prev] = prev  # the part before leads into the flipped group
            nxt[first] = cur  # viz: join
            group_prev = first
        else:
            count = 0
            while nxt[group_prev] != 0 and count < k:  # walk over the kept group
                group_prev = nxt[group_prev]  # viz: keep
                count += 1
        flip = not flip
    return nxt[0]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, k, head = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = flip_alternate(nxt, head, k)
        line = []
        cur = head
        while cur != 0:
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
