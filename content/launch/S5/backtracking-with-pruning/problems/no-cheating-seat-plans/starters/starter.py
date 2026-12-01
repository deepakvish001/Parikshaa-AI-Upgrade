import sys

sys.setrecursionlimit(10000)


def count_rows(i, prev, left, masks, rest):
    # Count the ways to seat left more students in rows i, i+1, ..., when row i-1 uses pattern prev.
    # masks[i] lists the good patterns of row i; rest[i] is the most students rows i.. can hold.
    # TODO: your code here
    return 0


def count_seatings(hall, m):
    # Build masks and rest for this hall, then return count_rows(0, 0, m, masks, rest).
    # TODO: your code here
    return 0


def main():
    # read the input, solve, print
    pass


main()
