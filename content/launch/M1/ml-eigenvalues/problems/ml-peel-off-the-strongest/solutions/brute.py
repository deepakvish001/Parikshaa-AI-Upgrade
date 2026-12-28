import sys
import math


def strongest_tunes(S, k):
    n = len(S)
    total = sum(v * v for row in S for v in row)
    numbers, tunes, left = [], [], []
    for _ in range(k):
        v = [1.0 + 0.37 * math.sin(3.0 * i + 1.0 + len(tunes)) for i in range(n)]
        for _ in range(400):
            v = [sum(a * b for a, b in zip(row, v)) for row in S]
            for u in tunes:
                part = sum(a * b for a, b in zip(u, v))
                v = [a - part * b for a, b in zip(v, u)]
            size = math.sqrt(sum(a * a for a in v))
            v = [a / size for a in v]
        first = next(a for a in v if abs(a) > 0.001)
        if first < 0:
            v = [-a for a in v]
        numbers.append(sum(a * sum(b * c for b, c in zip(row, v)) for a, row in zip(v, S)))
        tunes.append(v)
        total -= numbers[-1] ** 2
        left.append(total)
    return numbers, tunes, left


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, k = int(data[at]), int(data[at + 1])
        at += 2
        S = []
        for _ in range(n):
            S.append([float(v) for v in data[at:at + n]])
            at += n
        for number, tune, rest in zip(*strongest_tunes(S, k)):
            print(" ".join("%.9f" % (round(v, 9) + 0.0) for v in [number, rest] + tune))


main()
