import sys


def nearest(v):
    low = int(v // 1)
    return low if v - low < 0.5 else low + 1


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        x = [float(v) for v in data[at + 1:at + 1 + n]]
        at += 1 + n
        lo = hi = 0.0
        for v in x:
            if v < lo:
                lo = v
            if v > hi:
                hi = v
        if lo == hi:
            scale, zero = 1.0, 0
        else:
            scale = (hi - lo) / 255
            zero = nearest(-lo / scale)
        codes = []
        for v in x:
            c = nearest(v / scale) + zero
            codes.append(0 if c < 0 else 255 if c > 255 else c)
        print("%.9f %d" % (scale, zero))
        print(" ".join(str(c) for c in codes))
        print(" ".join("%.6f" % ((c - zero) * scale) for c in codes))


main()
