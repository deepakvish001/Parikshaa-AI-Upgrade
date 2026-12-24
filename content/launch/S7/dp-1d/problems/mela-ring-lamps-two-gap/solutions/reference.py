import sys


def line_best(joy, left, right):
    # The best total on the straight stretch joy[left..right], both ends included.
    three, two, one = 0, 0, 0
    for i in range(left, right + 1):
        three, two, one = two, one, max(one, three + joy[i])  # viz: stall
    return one


def most_joy(joy):
    n = len(joy)
    best = line_best(joy, 2, n - 1)
    best = max(best, joy[0] + line_best(joy, 3, n - 3))
    if n > 1:
        best = max(best, joy[1] + line_best(joy, 4, n - 2))
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(most_joy(data[1:]))


main()
