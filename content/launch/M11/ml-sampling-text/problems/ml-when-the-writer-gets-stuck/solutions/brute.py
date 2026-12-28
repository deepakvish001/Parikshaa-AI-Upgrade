import sys
import math


def read_run(rows, line, r):
    ent = []
    for row in rows:
        h = 0.0
        for p in row:
            if p > 0:
                h += p * math.log2(1 / p)
        ent.append(h)
    start = -1
    for i in range(len(rows) - r + 1):
        if all(ent[j] < line for j in range(i, i + r)):
            start = i
            break
    return ent, [math.pow(2, h) for h in ent], start


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, n, r = int(data[at]), int(data[at + 1]), int(data[at + 2])
        level = float(data[at + 3])
        at += 4
        rows = []
        for _ in range(m):
            rows.append([float(x) for x in data[at:at + n]])
            at += n
        ent, eff, start = read_run(rows, level, r)
        print(" ".join("%.6f" % x for x in ent))
        print(" ".join("%.6f" % x for x in eff))
        print(start)


main()
