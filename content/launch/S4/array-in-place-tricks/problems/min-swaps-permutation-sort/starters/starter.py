import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    p = [int(x) for x in data[1:1 + n]]   # p[i]: token of the passenger at position i + 1
    swaps = 0
    # TODO: the fewest swaps that put every passenger in token order
    sys.stdout.write(str(swaps) + "\n")


main()
