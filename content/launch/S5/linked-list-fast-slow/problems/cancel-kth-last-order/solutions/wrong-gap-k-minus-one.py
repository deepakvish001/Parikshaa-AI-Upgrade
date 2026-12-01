import sys


def remove_kth_from_end(nxt, head, k):
    dummy = len(nxt) - 1
    nxt[dummy] = head
    lead = dummy
    trail = dummy
    # BUG: opens a gap of k - 1 ("trail counts as one of the k"), so trail stops ON the
    # k-th order from the end and the cut removes the order after it. For k = 1 trail stops
    # on the last order and nothing is removed.
    for _ in range(k - 1):
        lead = nxt[lead]
    while nxt[lead] != 0:
        trail = nxt[trail]
        lead = nxt[lead]
    nxt[trail] = nxt[nxt[trail]]
    return nxt[dummy]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        val = [0] + [int(x) for x in data[pos:pos + n]] + [0]
        pos += n
        nxt = [0] + [int(x) for x in data[pos:pos + n]] + [0]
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
