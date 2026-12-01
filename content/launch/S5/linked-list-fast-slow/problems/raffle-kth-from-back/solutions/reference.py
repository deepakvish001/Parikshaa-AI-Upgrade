import sys


def kth_from_end(nxt, head, k):
    # nxt[i] is the person behind person i (0 = none); people are 1..n.
    # Returns the k-th person from the back, or 0 if the line has fewer than k people.
    lead = head
    # Open a gap of k: move lead k people back. If lead runs out first, the line is too short.
    for _ in range(k):
        if lead == 0:
            return 0  # viz: short
        lead = nxt[lead]  # viz: gap
    # Move both at the same speed; the gap of k never changes.
    trail = head
    while lead != 0:
        trail = nxt[trail]
        lead = nxt[lead]  # viz: walk
    # lead is one step past the last person, so trail is k people from the back.
    return trail  # viz: found


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        val = [0] * (n + 1)
        nxt = [0] * (n + 1)
        for i in range(1, n + 1):
            val[i] = int(data[pos + i - 1])
        pos += n
        for i in range(1, n + 1):
            nxt[i] = int(data[pos + i - 1])
        pos += n
        who = kth_from_end(nxt, head, k)
        out.append(str(val[who]) if who != 0 else "none")
    sys.stdout.write("\n".join(out) + "\n")


main()
