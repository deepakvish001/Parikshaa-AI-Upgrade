import sys
import math


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        h, n = data[at], data[at + 1]
        at += 2
        for _ in range(h):
            before = own = start = 0
            bits = 0.0
            for i in range(n):
                row = data[at:at + n]
                at += n
                if i < 2:
                    continue
                before += row[i - 1]
                own += row[i]
                start += row[0]
                for x in row:
                    if x > 0:
                        bits += x / 1000 * math.log2(1000 / x)
            count = n - 2
            bits /= count
            name = "mixed"
            if 2 * before >= 1000 * count:
                name = "previous"
            elif 2 * own >= 1000 * count:
                name = "itself"
            elif 2 * start >= 1000 * count:
                name = "first"
            elif bits >= math.log2(n) - 1 - 1e-9:
                name = "spread"
            print(name, "%.6f" % bits)


main()
