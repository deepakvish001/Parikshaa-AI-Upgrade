import sys
import math


def how_mixed(counts, amounts):
    whole = 0
    for c in counts:
        whole += c
    e, squares = 0.0, 0.0
    for c in counts:
        if c > 0:
            e += c / whole * math.log(whole / c, 2)
            squares += (c / whole) ** 2
    mean = math.fsum(amounts) / len(amounts)
    v = math.fsum((a - mean) ** 2 for a in amounts) / len(amounts)
    return e, 1 - squares, v


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k, m = int(data[at]), int(data[at + 1])
        at += 2
        counts = [int(x) for x in data[at:at + k]]
        at += k
        amounts = [float(x) for x in data[at:at + m]]
        at += m
        print("%.6f %.6f %.6f" % how_mixed(counts, amounts))


main()
