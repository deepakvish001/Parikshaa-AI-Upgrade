import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    s = data[1].decode()   # the n boxes, one lowercase letter (colour) each
    best = 0
    # TODO: find the length of the longest stretch in which every letter appears an even number of times
    print(best)


main()
