import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for tc in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        c = [int(x) for x in data[pos + 1 + n:pos + 1 + 2 * n]]
        pos += 1 + 2 * n
        # Step 1: m is a cheapest item (the first one if there are ties).
        m = 0
        for i in range(1, n):
            if a[i] < a[m]:
                m = i                                                          # viz: new-min
        # Step 2: the cheapest item from any other stall is m's partner.
        best = -1
        for i in range(n):
            if c[i] != c[m] and (best == -1 or a[i] < best):
                best = a[i]                                                    # viz: partner
        if best == -1:
            out.append("-1")                                                   # viz: none
        else:
            out.append(str(a[m] + best))                                       # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
