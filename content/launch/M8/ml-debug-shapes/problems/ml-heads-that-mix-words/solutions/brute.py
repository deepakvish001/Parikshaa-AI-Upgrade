import sys
import math


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        m, n, d, heads = [int(v) for v in data[pos:pos + 4]]
        pos += 4
        width = d // heads
        for _ in range(m):
            words = []
            for _ in range(n):
                words.append([float(v) for v in data[pos:pos + d]])
                pos += d
            for first in range(0, d, width):
                for one in words:
                    cells = []
                    for other in words:
                        total = 0.0
                        for j in range(first, first + width):
                            total += one[j] * other[j]
                        cells.append("%.8f" % (total / math.sqrt(width)))
                    print(" ".join(cells))


main()
