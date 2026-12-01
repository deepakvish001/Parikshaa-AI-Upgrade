import sys


def swap_pairs(nxt, n, head):
    # nxt[i] is the student behind student i (0 = none); slot n + 1 is spare and serves as a dummy
    # node in front of the head. Swap each pair (1st and 2nd, 3rd and 4th, ...) by relinking and
    # return the new head. A last student without a partner stays where he is.
    dummy = n + 1
    nxt[dummy] = head
    tail = dummy  # the last student of the part that is already done
    while nxt[tail] != 0 and nxt[nxt[tail]] != 0:
        a = nxt[tail]
        b = nxt[a]
        after = nxt[b]  # save the rest of the queue before any arrow changes
        nxt[tail] = b  # viz: swap
        nxt[b] = a
        nxt[a] = after
        tail = a
    return nxt[dummy]  # viz: done


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        v = [0] * (n + 2)
        for i in range(1, n + 1):
            v[i] = int(data[pos + i - 1])
        pos += n
        nxt = [0] * (n + 2)
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = swap_pairs(nxt, n, head)
        line = []
        cur = head
        while cur != 0:
            line.append(v[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
