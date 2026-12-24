import sys


def smallest_gap(n, w):
    # Return the smallest difference between the two shares.
    a = b = 0
    for x in sorted(w, reverse=True):
        if a <= b:
            a += x
        else:
            b += x
    return abs(a - b)


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    print(smallest_gap(n, [int(x) for x in data[1:]]))


main()
