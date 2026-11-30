import sys


def print_full_row(w):
    # Print one row of w '#' characters.
    # TODO: your code here
    pass


def print_hollow_row(w):
    # Print '#', then w - 2 dots, then '#'. If w is 1, print only one '#'.
    # TODO: your code here
    pass


def print_box(w, h):
    # Print the whole box: a full row on top, hollow rows in the middle,
    # and a full row at the bottom (only if h is 2 or more).
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        w, h = int(data[pos]), int(data[pos + 1])
        pos += 2
        print_box(w, h)


main()
