import sys
import math


def glide(a, b, done, whole):
    return b + (a - b) * (1 + math.cos(math.pi * done / whole)) / 2


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        top, total, peak = float(data[at]), int(data[at + 1]), int(data[at + 2])
        start = top / float(data[at + 3])
        end = start / float(data[at + 4])
        high, low, q = float(data[at + 5]), float(data[at + 6]), int(data[at + 7])
        at += 8
        for word in data[at:at + q]:
            s = int(word)
            if s <= peak:
                print("%.9f %.9f" % (glide(start, top, s, peak), glide(high, low, s, peak)))
            else:
                done, whole = s - peak, total - 1 - peak
                print("%.9f %.9f" % (glide(top, end, done, whole), glide(low, high, done, whole)))
        at += q


main()
