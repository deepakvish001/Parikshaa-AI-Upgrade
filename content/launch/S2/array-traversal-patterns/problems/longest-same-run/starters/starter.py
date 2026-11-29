import sys


def longest_same_run(a):
    # Return two numbers: the length of the longest block of equal neighbours, and its value.
    # On a tie, use the block that comes first.
    # TODO: your code here
    return 0, 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    length, value = longest_same_run(a)
    sys.stdout.write(str(length) + " " + str(value) + "\n")


main()
