import sys


def replace_char(s, x, y):
    # Return a new string: s with every character x replaced by y.
    # A Python string cannot change, so build a new one.
    # TODO: your code here
    return s


def main():
    data = sys.stdin.read().split()
    s, x, y = data[0], data[1], data[2]
    sys.stdout.write(replace_char(s, x, y) + "\n")


main()
