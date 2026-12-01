import sys


def clamp_all(a, lo, hi):
    # a is the caller's list: a reading below lo becomes lo, a reading above hi becomes hi.
    for i in range(len(a)):
        if a[i] < lo:
            a[i] = lo  # viz: raise
        elif a[i] > hi:
            a[i] = hi  # viz: lower


def main():
    data = sys.stdin.buffer.read().split()
    n, lo, hi = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    clamp_all(a, lo, hi)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
