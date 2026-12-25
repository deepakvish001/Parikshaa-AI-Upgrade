import sys


def main():
    lo, hi = sys.stdin.read().split()
    w = len(lo)
    good = 0
    for x in range(int(lo), int(hi) + 1):
        if lo <= str(x).zfill(w)[::-1] <= hi:
            good += 1
    print(good % 1000000007)


main()
