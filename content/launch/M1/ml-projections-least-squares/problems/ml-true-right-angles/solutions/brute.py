import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, d, tol = int(data[at]), int(data[at + 1]), float(data[at + 2])
        at += 3
        rows = []
        for _ in range(n):
            rows.append([float(v) for v in data[at:at + d]])
            at += d
        found = 0
        for i in range(n):
            for j in range(i):
                dot = aa = bb = 0.0
                for p, q in zip(rows[i], rows[j]):
                    dot += p * q
                    aa += p * p
                    bb += q * q
                if aa > 0 and bb > 0 and abs(dot) <= tol * math.sqrt(aa) * math.sqrt(bb):
                    found += 1
        print(found)


main()
