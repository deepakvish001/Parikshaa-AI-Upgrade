import sys


def keep_inside(readings, lo, hi):
    kept, raised, lowered = [], 0, 0
    for x in readings:
        if x < lo:
            kept.append(lo)
            raised += 1
        elif x > hi:
            kept.append(hi)
            lowered += 1
        else:
            kept.append(x)
    return kept, raised, lowered


def main():
    data = sys.stdin.read().split()
    at = 1
    for _ in range(int(data[0])):
        n, lo, hi = int(data[at]), float(data[at + 1]), float(data[at + 2])
        at += 3
        readings = [float(w) for w in data[at:at + n]]
        at += n
        kept, raised, lowered = keep_inside(readings, lo, hi)
        print(raised, lowered)
        print(" ".join("%.2f" % x for x in kept))


main()
