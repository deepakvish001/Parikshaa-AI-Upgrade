import sys
import math


def far_seasons(A, x, ks):
    want = set(ks)
    seen = {}
    now, total = list(x), 0.0
    for k in range(max(ks) + 1):
        if k:
            now = [sum(a * v for a, v in zip(row, now)) for row in A]
        big = max(abs(v) for v in now)
        now = [v / big for v in now]
        total += math.log(big)
        if k in want:
            seen[k] = (total, now)
    return [seen[k][0] for k in ks], [seen[k][1] for k in ks]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, q = int(data[at]), int(data[at + 1])
        at += 2
        A = []
        for _ in range(n):
            A.append([float(v) for v in data[at:at + n]])
            at += n
        x = [float(v) for v in data[at:at + n]]
        at += n
        ks = [int(v) for v in data[at:at + q]]
        at += q
        logs, shapes = far_seasons(A, x, ks)
        for s, y in zip(logs, shapes):
            print(" ".join("%.9f" % (round(v, 9) + 0.0) for v in [s] + list(y)))


main()
