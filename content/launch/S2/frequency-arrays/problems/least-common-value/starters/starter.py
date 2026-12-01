import sys

MAXV = 1000


def least_common(a):
    # Return the number from a with the smallest count (only numbers that appear count).
    # On a tie, return the smallest such number.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(least_common(a)) + "\n")


main()
