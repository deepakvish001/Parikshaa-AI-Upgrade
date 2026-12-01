import sys


def reverse_route(nxt, head):
    # nxt[i] is the stop after stop i on the morning route (0 = none). Turn every arrow around
    # and return the new first stop.
    prev = 0
    cur = head
    while cur != 0:
        after = nxt[cur]  # save the rest of the route before this arrow is turned
        nxt[cur] = prev  # viz: flip
        prev = cur
        cur = after
    return prev  # viz: done


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        v = [0] * (n + 1)
        for i in range(1, n + 1):
            v[i] = int(data[pos + i - 1])
        pos += n
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = reverse_route(nxt, head)
        line = []
        cur = head
        while cur != 0:
            line.append(v[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
