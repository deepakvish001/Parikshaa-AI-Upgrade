import sys


def double_all(a):
    # Double every price in a. a is the caller's list, so change a[i] directly.
    # Return nothing.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    double_all(a)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
