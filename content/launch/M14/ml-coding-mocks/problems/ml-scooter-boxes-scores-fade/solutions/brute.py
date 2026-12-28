import sys
import math


def overlap(a, b):
    wide = min(a[2], b[2]) - max(a[0], b[0])
    high = min(a[3], b[3]) - max(a[1], b[1])
    if wide <= 0 or high <= 0:
        return 0.0
    both = wide * high
    return both / ((a[2] - a[0]) * (a[3] - a[1]) + (b[2] - b[0]) * (b[3] - b[1]) - both)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, mode, value, floor, keep = int(data[at]), data[at + 1], float(data[at + 2]), float(data[at + 3]), int(data[at + 4])
        at += 5
        left = []
        for i in range(n):
            left.append([i, [int(v) for v in data[at:at + 4]], float(data[at + 4])])
            at += 5
        found = []
        while left and len(found) < keep:
            top = max(item[2] for item in left)
            one = next(item for item in left if item[2] >= top - 1e-9)
            if one[2] < floor - 1e-9:
                break
            found.append((one[0], one[2]))
            left.remove(one)
            for item in left:
                o = overlap(item[1], one[1])
                if mode == "smooth":
                    item[2] *= math.exp(-o * o / value)
                elif o > value:
                    item[2] *= 1 - o
        print(len(found))
        for i, s in found:
            print("%d %.6f" % (i, s))


main()
