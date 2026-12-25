import sys


def add_trips(n, src, dst):
    # src[i] -> dst[i] are the transfers. Return the extra trips as (start, end) pairs.
    # TODO: your code here
    return []


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    src = data[2::2][:m]
    dst = data[3::2][:m]
    # solve and print
    pass


main()
