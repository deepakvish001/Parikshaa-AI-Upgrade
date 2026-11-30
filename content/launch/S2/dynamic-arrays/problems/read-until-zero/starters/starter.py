import sys


def read_until_zero(data):
    # data is the list of input words. Return a list of the numbers before the 0 marker.
    v = []
    # TODO: your code here
    return v


def reversed_list(v):
    # Return a new list with the values of v, from the last to the first.
    r = []
    # TODO: your code here
    return r


def main():
    data = sys.stdin.buffer.read().split()
    v = read_until_zero(data)
    r = reversed_list(v)
    sys.stdout.write(str(len(v)) + "\n" + " ".join(map(str, r)) + "\n")


main()
