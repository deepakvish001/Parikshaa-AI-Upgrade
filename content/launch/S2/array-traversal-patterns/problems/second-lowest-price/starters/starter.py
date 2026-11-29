import sys

NO_PRICE = sys.maxsize  # the same value as LLONG_MAX: bigger than every real price


def second_lowest(a):
    # Return the second lowest DISTINCT price in a, or -1 if every price is the same.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    answer = second_lowest(a)
    sys.stdout.write(("NONE" if answer == -1 else str(answer)) + "\n")


main()
