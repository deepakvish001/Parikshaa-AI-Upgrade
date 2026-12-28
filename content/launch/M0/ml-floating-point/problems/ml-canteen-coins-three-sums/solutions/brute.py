import sys
import struct


def f32(x):
    return struct.unpack("f", struct.pack("f", x))[0]


def halves(coins, lo, hi):
    if hi - lo == 1:
        return coins[lo]
    mid = lo + (hi - lo) // 2
    return f32(halves(coins, lo, mid) + halves(coins, mid, hi))


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n = int(data[at])
        coins = [f32(float(word)) for word in data[at + 1:at + 1 + n]]
        at += 1 + n
        plain = 0.0
        for x in coins:
            plain = f32(plain + x)
        s = c = 0.0
        for x in coins:
            y = f32(x - c)
            t = f32(s + y)
            c = f32(f32(t - s) - y)
            s = t
        print(" ".join("%.9g" % (v + 0.0) for v in (plain, s, halves(coins, 0, n))))


main()
