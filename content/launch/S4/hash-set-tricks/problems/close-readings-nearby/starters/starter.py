import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k, t = int(data[0]), int(data[1]), int(data[2])
    a = [0] + [int(x) for x in data[3:3 + n]]   # a[1..n]
    # TODO: find the smallest j that has an i with j - i <= k and |a[i] - a[j]| <= t,
    # and for it the largest such i. Print "i j", or -1 if there is none.
    print("0 0")


main()
