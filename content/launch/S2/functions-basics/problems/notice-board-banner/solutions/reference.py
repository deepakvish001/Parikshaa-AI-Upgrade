import sys


def print_full_row(w):
    # One row of w '#' characters. "#" * w repeats '#' w times.
    print("#" * w)


def print_hollow_row(w):
    # A wall '#', then w - 2 dots, then a wall '#'. A box 1 wide has only one '#'.
    if w == 1:
        print("#")
    else:
        print("#" + "." * (w - 2) + "#")


def print_box(w, h):
    print_full_row(w)  # viz: top
    for row in range(2, h):
        print_hollow_row(w)  # viz: middle
    if h >= 2:
        print_full_row(w)  # viz: bottom


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    for _ in range(t):
        w, h = int(data[pos]), int(data[pos + 1])
        pos += 2
        print_box(w, h)


main()
