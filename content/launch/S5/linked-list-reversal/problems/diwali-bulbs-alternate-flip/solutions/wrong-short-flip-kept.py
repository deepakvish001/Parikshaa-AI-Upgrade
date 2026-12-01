import sys


def flip_alternate(nxt, head, k):
    nxt[0] = head
    group_prev = 0
    flip = True
    while nxt[group_prev] != 0:
        if flip:
            # BUG: the rule from "reverse in groups of k" is copied over: count first and leave a short group
            # alone. Here a short last group on a flip turn must be flipped too.
            probe = nxt[group_prev]
            count = 0
            while probe != 0 and count < k:
                probe = nxt[probe]
                count += 1
            if count < k:
                break
            first = nxt[group_prev]
            prev = probe
            cur = first
            for _ in range(k):
                after = nxt[cur]
                nxt[cur] = prev
                prev = cur
                cur = after
            nxt[group_prev] = prev
            group_prev = first
        else:
            count = 0
            while nxt[group_prev] != 0 and count < k:
                group_prev = nxt[group_prev]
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
        nxt = [0] + [int(x) for x in data[pos:pos + n]]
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
