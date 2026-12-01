import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # jar types, each 1, 2 or 3
    swaps = 0
    # TODO: the fewest swaps that put all 1s first, then all 2s, then all 3s
    sys.stdout.write(str(swaps) + "\n")


main()
