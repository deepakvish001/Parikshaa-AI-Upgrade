import sys

out = []


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        n = int(data[pos])
        h = [int(x) for x in data[pos + 1:pos + 1 + 2 * n]]
        pos += 1 + 2 * n
        h.sort()
        best = 0
        # Pair neighbours in sorted order: (h[0], h[1]), (h[2], h[3]), ...
        for i in range(0, 2 * n, 2):
            d = h[i + 1] - h[i]                                                # viz: pair
            best = max(best, d)
        out.append(str(best))                                                  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
