import sys


def solve(n, cap, w):
    # TODO: w holds the n weights. Each boat carries at most 2 people with total weight <= cap.
    # Return the smallest number of boats.
    return ""


def main():
    data = sys.stdin.buffer.read().split()
    n, cap = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    sys.stdout.write(str(solve(n, cap, w)) + "\n")


main()
