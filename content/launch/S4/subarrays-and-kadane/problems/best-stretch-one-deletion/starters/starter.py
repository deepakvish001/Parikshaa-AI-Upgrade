import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    best = 0
    # TODO: the best total of a block of songs, with at most 1 song dropped from inside it
    print(best)


main()
