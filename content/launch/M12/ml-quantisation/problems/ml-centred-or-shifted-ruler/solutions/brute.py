import sys


def nearest(v):
    low = int(v // 1)
    part = v - low
    if part < 0.5 or (part == 0.5 and low % 2 == 0):
        return low
    return low + 1


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, b = int(data[at]), int(data[at + 1])
        x = [float(v) for v in data[at + 2:at + 2 + n]]
        at += 2 + n
        big = max(abs(v) for v in x)
        if big == 0:
            print("%.9f %.9f centred" % (0, 0))
            continue
        gap = big / (2 ** (b - 1) - 1)
        first = 0.0
        for v in x:
            first += (v - gap * nearest(v / gap)) ** 2
        lo, hi = min(x + [0.0]), max(x + [0.0])
        last = 2 ** b - 1
        gap = (hi - lo) / last
        zero = nearest(-lo / gap)
        second = 0.0
        for v in x:
            code = min(last, max(0, nearest(v / gap) + zero))
            second += (v - (code - zero) * gap) ** 2
        first /= n
        second /= n
        print("%.9f %.9f %s" % (first, second, "centred" if first <= second + 1e-12 else "shifted"))


main()
