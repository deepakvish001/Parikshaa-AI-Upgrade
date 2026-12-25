import sys


def main():
    d = sys.stdin.read().split()
    n, a, b = int(d[0]), int(d[1]), int(d[2])
    row = d[3:3 + n]
    lo, hi = 0, n
    out = []
    while lo < hi:
        take = min(a, hi - lo)
        out += row[lo:lo + take]
        lo += take
        take = min(b, hi - lo)
        out += row[hi - take:hi][::-1]
        hi -= take
    print(" ".join(out))


main()
