import sys
import math


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        b, t, d = int(data[at]), int(data[at + 1]), int(data[at + 2])
        lengths = [int(x) for x in data[at + 3:at + 3 + b]]
        at += 3 + b
        for n in lengths:
            table = []
            for _ in range(t):
                table.append([float(x) for x in data[at:at + t]])
                at += t
            words = []
            for _ in range(t):
                words.append([float(x) for x in data[at:at + d]])
                at += d
            for row in table:
                seen = row[:n]
                top = max(seen)
                power = [math.exp(s - top) for s in seen]
                total = sum(power)
                print(" ".join("%.8f" % (sum(p * words[j][c] for j, p in enumerate(power)) / total) for c in range(d)))


main()
