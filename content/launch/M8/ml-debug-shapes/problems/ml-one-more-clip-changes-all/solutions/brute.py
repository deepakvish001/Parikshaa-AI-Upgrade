import sys
import math


def main():
    data = sys.stdin.read().split()
    pos = 1
    for _ in range(int(data[0])):
        n, c, bar = int(data[pos]), int(data[pos + 1]), float(data[pos + 2])
        pos += 3
        for _ in range(n):
            z = [float(v) for v in data[pos:pos + c]]
            pos += c
            call = z.index(max(z))
            powers = [math.exp(v - z[call]) for v in z]
            below = sum(powers)
            if powers[call] / below < bar:
                call = -1
            print(" ".join("%.8f" % (v / below) for v in powers), call)


main()
