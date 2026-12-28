import sys
import math


def match(a, b):
    dot = aa = bb = 0.0
    for p, q in zip(a, b):
        dot += p * q
        aa += p * p
        bb += q * q
    if aa == 0 or bb == 0:
        return 0.0
    return dot / math.sqrt(aa) / math.sqrt(bb)


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        m, k, d = (int(v) for v in data[at:at + 3])
        at += 3
        rows = [[float(v) for v in data[at + i * d:at + (i + 1) * d]] for i in range(m + k)]
        at += (m + k) * d
        for a in rows[:m]:
            print(" ".join("%.6f" % match(a, b) for b in rows[m:]))
        print(1)


main()
