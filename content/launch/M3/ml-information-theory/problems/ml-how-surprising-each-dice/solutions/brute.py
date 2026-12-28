import sys
import math


def face_surprise(counts):
    n = sum(counts)
    out = []
    h = 0.0
    for c in counts:
        if c == 0:
            out.append(-1.0)
            continue
        s = math.log2(n) - math.log2(c)
        out.append(s)
        h += c * s / n
    return out, h


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        k = int(data[at])
        counts = [int(x) for x in data[at + 1:at + 1 + k]]
        at += 1 + k
        s, h = face_surprise(counts)
        print(" ".join("%.6f" % x for x in s))
        print("%.6f" % h)


main()
