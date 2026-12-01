import sys


def solve(n, T, a):
    # TODO: a[0..n-1] are the prices. Return the number of triples i < j < k with
    # a[i] + a[j] + a[k] == T.
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n, T = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    print(solve(n, T, a))


main()
