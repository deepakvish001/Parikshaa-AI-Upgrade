import sys


def add_range(a, l, r, x):
    # Changes the caller's list: students l..r (1-based, both ends included) get x points.
    for i in range(l - 1, r):
        a[i] += x  # viz: add


def min_and_max(a):
    # Two answers. Start both from a real value, a[0], never from 0.
    lo = a[0]
    hi = a[0]
    for v in a:
        if v < lo:
            lo = v
        if v > hi:
            hi = v
    return lo, hi  # viz: done


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    pos = 2 + n
    for _ in range(q):
        l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
        pos += 3
        add_range(a, l, r, x)
    lo, hi = min_and_max(a)
    sys.stdout.write(" ".join(map(str, a)) + "\n" + str(lo) + " " + str(hi) + "\n")


main()
