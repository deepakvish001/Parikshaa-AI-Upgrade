import sys


def top_two_sum(a):
    # Return the sum of the two biggest values of a, taken from two different boxes.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(top_two_sum(a)) + "\n")


main()
