import sys


def add_range(a, l, r, x):
    # Add x to positions l..r of a (1-based, both ends included).
    # Change the list a itself: main uses it after the call. Return nothing.
    # TODO: your code here
    pass


def min_and_max(a):
    # Return two answers: the smallest and the biggest value in a.
    # TODO: your code here
    return 0, 0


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
