import sys


def min_max(a):
    # Wrong: starts from "big enough" numbers that are not big enough. If every
    # value is above 1000000, lo stays 1000000; if every value is below -1000000,
    # hi stays -1000000.
    lo = 1000000
    hi = -1000000
    for x in a:
        if x < lo:
            lo = x
        if x > hi:
            hi = x
    return lo, hi


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        a = [int(x) for x in data[pos + 1:pos + 1 + n]]
        pos += 1 + n
        lo, hi = min_max(a)
        out.append(f"{lo} {hi}")
    sys.stdout.write("\n".join(out) + "\n")


main()
