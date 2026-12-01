import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]   # the seed weights
    best = 0
    # TODO: the widest gap between neighbouring weights in sorted order
    print(best)


main()
