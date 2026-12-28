import sys
import struct


def squeeze(x):
    return struct.unpack("<f", struct.pack("<f", x))[0]


def next_mark(x):
    bits = struct.unpack("<I", struct.pack("<f", x))[0]
    return struct.unpack("<f", struct.pack("<I", bits + 1))[0]


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        start, step, k = float(data[at]), float(data[at + 1]), int(data[at + 2])
        at += 3
        shown = squeeze(start)
        gap = next_mark(shown) - shown
        true = start
        for _ in range(k):
            shown = squeeze(shown + step)
            true += step
        print("%.12f %.12f %.12f" % (gap, shown, true - shown))


main()
