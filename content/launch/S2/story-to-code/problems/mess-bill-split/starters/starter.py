import sys


def split_bill(T, n):
    # Return the answer lines as a list of strings, for example ["4 friends pay 167", "2 friends pay 166"].
    # When the bill splits exactly, return only one line.
    lines = []
    # TODO: your code here
    return lines


def main():
    data = sys.stdin.buffer.read().split()
    T, n = int(data[0]), int(data[1])
    lines = split_bill(T, n)
    sys.stdout.write("\n".join(lines) + "\n")


main()
