import sys


def print_full_row(w):
    print("#" * w)


def print_hollow_row(w):
    if w == 1:
        print("#")
    else:
        print("#" + "." * (w - 2) + "#")


# Wrong: always prints a bottom row, so a box of height 1 comes out as two full rows.
def print_box(w, h):
    print_full_row(w)
    for row in range(2, h):
        print_hollow_row(w)
    print_full_row(w)


data = sys.stdin.read().split()
t = int(data[0])
for k in range(t):
    print_box(int(data[1 + 2 * k]), int(data[2 + 2 * k]))
