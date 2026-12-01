import sys


def stats(a):
    # Return two answers: the sum of all values in a, and how many of them are even.
    # TODO: your code here
    return 0, 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    total, evens = stats(a)
    sys.stdout.write(str(total) + " " + str(evens) + "\n")


main()
