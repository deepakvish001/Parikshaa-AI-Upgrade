import sys


def main():
    data = sys.stdin.read().split()
    n, s = int(data[0]), data[1]   # s[0..n-1]: the winner of each event
    # TODO: count the stretches where a, b and c appear equally often
    print(0)


main()
