import sys


def clamp_all(a, lo, hi):
    # Wrong: the two bounds are swapped. A reading that is too low is set to hi,
    # and a reading that is too high is set to lo.
    for i in range(len(a)):
        if a[i] < lo:
            a[i] = hi
        elif a[i] > hi:
            a[i] = lo


def main():
    data = sys.stdin.buffer.read().split()
    n, lo, hi = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:3 + n]]
    clamp_all(a, lo, hi)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
