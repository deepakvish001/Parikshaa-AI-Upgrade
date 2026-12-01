import sys


def partition_copies(marks, nxt, head, x):
    # marks[i] is the mark on copy i, nxt[i] the copy after it (0 = none); copies are 1..n.
    # Two spare slots are dummy fronts: n + 1 for the "below x" pile, n + 2 for the rest.
    n = len(nxt) - 3
    low_dummy, high_dummy = n + 1, n + 2
    low_tail, high_tail = low_dummy, high_dummy
    cur = head
    while cur != 0:
        if marks[cur] <= x:  # BUG: a copy with exactly x marks does not need a recheck
            nxt[low_tail] = cur
            low_tail = cur
        else:
            nxt[high_tail] = cur
            high_tail = cur
        cur = nxt[cur]
    # Cut the second pile, or its last copy would still point into the old order.
    nxt[high_tail] = 0
    nxt[low_tail] = nxt[high_dummy]
    return nxt[low_dummy]


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        marks = [0] * (n + 3)
        nxt = [0] * (n + 3)
        for i in range(1, n + 1):
            marks[i] = int(data[pos + i - 1])
        pos += n
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        head = partition_copies(marks, nxt, head, x)
        line = []
        cur = head
        while cur != 0:
            line.append(cur)
            cur = nxt[cur]
        out.append(" ".join(map(str, line)))
    sys.stdout.write("\n".join(out) + "\n")


main()
