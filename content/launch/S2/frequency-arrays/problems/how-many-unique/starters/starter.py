import sys


def unique_counts(a):
    # Return two numbers: how many different values are in a,
    # and how many values appear exactly once.
    # TODO: your code here
    return 0, 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    distinct, once = unique_counts(a)
    sys.stdout.write(str(distinct) + " " + str(once) + "\n")


main()
