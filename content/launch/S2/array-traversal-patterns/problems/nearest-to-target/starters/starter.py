import sys


def nearest_to_target(a, t):
    # Return the value of a closest to t. On a tie, return the smaller value.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    t = int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    sys.stdout.write(str(nearest_to_target(a, t)) + "\n")


main()
