import sys


def solve(n, a):
    # TODO: a is sorted. Return the list of the squares a[i] * a[i], in non-decreasing order.
    return []


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(" ".join(map(str, solve(n, a))) + "\n")


main()
