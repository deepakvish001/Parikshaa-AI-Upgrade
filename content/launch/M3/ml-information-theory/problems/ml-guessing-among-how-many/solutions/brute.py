import sys
import math


def size_of(chances):
    product = 1
    for r in chances:
        product *= round(r * 1000000)
    n = len(chances)
    return 2 ** ((n * math.log2(1000000) - math.log2(product)) / n)


def guess_sizes(chances, lengths):
    out = []
    at = 0
    for n in lengths:
        out.append(size_of(chances[at:at + n]))
        at += n
    return out, size_of(chances)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m = int(data[at])
        lengths = [int(x) for x in data[at + 1:at + 1 + m]]
        at += 1 + m
        chances = [float(x) for x in data[at:at + sum(lengths)]]
        at += len(chances)
        each, whole = guess_sizes(chances, lengths)
        print(" ".join("%.6f" % x for x in each))
        print("%.6f" % whole)


main()
