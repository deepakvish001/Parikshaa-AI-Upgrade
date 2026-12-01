import sys


def count_even(a):
    # Return how many numbers in a are even.
    even = 0
    # TODO: your code here
    return even


def count_odd(a):
    # Return how many numbers in a are odd.
    odd = 0
    # TODO: your code here
    return odd


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(count_even(a)) + " " + str(count_odd(a)) + "\n")


main()
