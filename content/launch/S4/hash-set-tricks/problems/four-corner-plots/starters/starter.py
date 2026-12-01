import sys


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    pts = [(int(data[1 + 2 * p]), int(data[2 + 2 * p])) for p in range(n)]
    # TODO: count the plots: rectangles with sides along the axes, area > 0,
    # and a peg at each of the 4 corners
    print(0)


main()
