import sys


def kth_from_end(nxt, head, k):
    lead = head
    for _ in range(k):
        # BUG: checks the person BEHIND lead instead of lead itself. When k equals the length,
        # the last move would take lead from the last person to 0, which is fine, but this
        # check stops there and says the line is too short.
        if nxt[lead] == 0:
            return 0
        lead = nxt[lead]
    trail = head
    while lead != 0:
        trail = nxt[trail]
        lead = nxt[lead]
    return trail


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n, head, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        val = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        nxt = [0] + [int(x) for x in data[pos:pos + n]]
        pos += n
        who = kth_from_end(nxt, head, k)
        out.append(str(val[who]) if who != 0 else "none")
    sys.stdout.write("\n".join(out) + "\n")


main()
