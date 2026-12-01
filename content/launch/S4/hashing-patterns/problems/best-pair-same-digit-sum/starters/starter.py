import sys


def solve(a):
    # TODO: a is the list of coupon values. Return the largest a[i] + a[j] (i != j) among
    # pairs with equal digit sums, or -1 if there is no such pair.
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    print(solve(a))


main()
