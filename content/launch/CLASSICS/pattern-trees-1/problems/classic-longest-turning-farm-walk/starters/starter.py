import sys


def longest_zigzag(n, left, right):
    # left[i] and right[i] are the junctions below i, 0 for none. Return the number of steps.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    left = [0] + [int(x) for x in data[1:2 * n + 1:2]]
    right = [0] + [int(x) for x in data[2:2 * n + 2:2]]
    print(longest_zigzag(n, left, right))


main()
