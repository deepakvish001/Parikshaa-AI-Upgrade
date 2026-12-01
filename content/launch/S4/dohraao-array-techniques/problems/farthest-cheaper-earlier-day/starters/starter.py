import sys


def solve(n, a):
    # TODO: a is the list of the n prices. Return the largest j - i over days i <= j
    # with a[i] <= a[j].
    return -1


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(solve(n, a)) + "\n")


main()
