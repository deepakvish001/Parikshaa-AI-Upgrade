import sys


def middle_node(nxt, head):
    # nxt[i] is the student behind student i (0 = none); students are 1..n.
    # slow moves one student per round, fast moves two.
    slow = head
    fast = head  # viz: start
    # Both checks are needed before the jump of two: fast must exist, and so must the one behind it.
    while fast != 0 and nxt[fast] != 0:
        slow = nxt[slow]
        fast = nxt[nxt[fast]]  # viz: move
    # fast fell off the end (odd n: it stands on the last student; even n: it is 0).
    return slow  # viz: found


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head = int(data[pos]), int(data[pos + 1])
        pos += 2
        val = [0] * (n + 1)
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            val[i] = int(data[pos + i - 1])
        pos += n
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        out.append(str(val[middle_node(nxt, head)]))
    sys.stdout.write("\n".join(out) + "\n")


main()
