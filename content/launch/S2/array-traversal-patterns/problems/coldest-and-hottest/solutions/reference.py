import sys


def coldest_and_hottest(a):
    # One walk, two answers. Both start at box 0, a real reading.
    lo = a[0]
    hi = a[0]  # viz: start
    for i in range(1, len(a)):
        if a[i] < lo:
            lo = a[i]  # viz: low
        if a[i] > hi:
            hi = a[i]  # viz: high
    return lo, hi


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    lo, hi = coldest_and_hottest(a)
    sys.stdout.write(f"{lo} {hi}\n")


main()
