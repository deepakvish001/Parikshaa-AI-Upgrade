import sys


def closeness(a, b):
    top = la = lb = 0
    for x, y in zip(a, b):
        top += x * y
        la += x * x
        lb += y * y
    if la == 0 or lb == 0:
        return 0.0
    return round(top / math.sqrt(la * lb), 9)


def main():
    rows = [[int(x) for x in s.split()] for s in sys.stdin.read().strip().split("\n")]
    at = 1
    for _ in range(rows[0][0]):
        n, d, q, k = rows[at]
        notes = rows[at + 1:at + 1 + n]
        asks = rows[at + 1 + n:at + 1 + n + q]
        at += 1 + n + q
        for a in asks:
            pairs = sorted((-closeness(a, b), i) for i, b in enumerate(notes))
            print(" ".join("%d %.6f" % (i, 0.0 - c) for c, i in pairs[:k]))


import math
main()
