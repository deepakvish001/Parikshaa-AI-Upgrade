import sys


def shrink(flat, big, small):
    total = 1
    for s in small:
        total *= s
    out = [0.0] * total
    skip = len(big) - len(small)
    for c in range(len(flat)):
        rest = c
        place = []
        for s in reversed(big):
            place.append(rest % s)
            rest //= s
        place.reverse()
        at = 0
        for i, s in enumerate(small):
            at = at * s + (0 if s == 1 else place[skip + i])
        out[at] += flat[c]
    return out


def main():
    rows = sys.stdin.read().split("\n")
    at = 1
    for _ in range(int(rows[0])):
        big = [int(x) for x in rows[at].split()][1:]
        flat = [float(x) for x in rows[at + 1].split()]
        small = [int(x) for x in rows[at + 2].split()][1:]
        at += 3
        print(*([len(small)] + small))
        print(" ".join("%.10g" % x for x in shrink(flat, big, small)))


main()
