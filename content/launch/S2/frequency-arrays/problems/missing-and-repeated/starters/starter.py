import sys


def repeated_and_missing(a):
    # The values of a are the numbers 1..n, except that one number appears twice
    # and one number is missing. Return two numbers: the repeated one, then the missing one.
    # TODO: your code here
    return 0, 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    repeated, missing = repeated_and_missing(a)
    sys.stdout.write(str(repeated) + " " + str(missing) + "\n")


main()
