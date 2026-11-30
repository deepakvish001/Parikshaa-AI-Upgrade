import sys


def double_all(a):
    # Wrong: this builds a new list and points the local name a at it.
    # The caller's list is never touched, so the old prices are printed.
    a = [x * 2 for x in a]


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    double_all(a)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
