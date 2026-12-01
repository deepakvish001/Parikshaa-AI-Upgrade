import sys


def best_area(h, w, lo, hi):
    # Return the biggest banner area over shops lo..hi: (lowest awning) * (total width).
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    # read the input, solve, print
    n = int(data[0])
    w = [int(v) for v in data[1:1 + n]]
    h = [int(v) for v in data[1 + n:1 + 2 * n]]
    print(best_area(h, w, 0, n - 1))


main()
