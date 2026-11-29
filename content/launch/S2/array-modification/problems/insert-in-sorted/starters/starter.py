import sys


def insert_in_sorted(a, size, x):
    # a holds size values in non-decreasing order, plus one free box at the end (a[size]).
    # Put x in its place, after any values equal to x, by shifting the bigger values right.
    # Return the box index (0-based) where x was put.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]] + [0]
    p = insert_in_sorted(a, n, x)
    sys.stdout.write(str(p + 1) + "\n" + " ".join(map(str, a)) + "\n")


main()
