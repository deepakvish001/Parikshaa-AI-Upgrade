import sys


def remove_kth_from_end(nxt, head, k):
    # nxt[i] is the order after order i (0 = none); orders are 1..n, and 1 <= k <= n.
    # Slot n + 1 is a dummy in front of the first order, so removing the first order needs no special case.
    dummy = len(nxt) - 1
    nxt[dummy] = head
    lead = dummy
    trail = dummy
    # Open a gap of k between trail and lead.
    for _ in range(k):
        lead = nxt[lead]  # viz: gap
    # Stop when lead is ON the last order: then trail is just before the k-th from the end.
    while nxt[lead] != 0:
        trail = nxt[trail]
        lead = nxt[lead]  # viz: walk
    nxt[trail] = nxt[nxt[trail]]  # viz: cut
    return nxt[dummy]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        val = [0] * (n + 2)
        nxt = [0] * (n + 2)
        for i in range(1, n + 1):
            val[i] = int(data[pos + i - 1])
        pos += n
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = remove_kth_from_end(nxt, head, k)
        line = []
        cur = head
        while cur != 0:
            line.append(val[cur])
            cur = nxt[cur]
        out.append(" ".join(map(str, line)) if line else "empty")
    sys.stdout.write("\n".join(out) + "\n")


main()
