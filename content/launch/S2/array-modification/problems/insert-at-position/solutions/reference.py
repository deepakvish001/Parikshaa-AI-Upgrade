import sys


def insert_at(a, size, p, x):
    # a has one free box at the end. Open a hole at box p - 1 by shifting from the END,
    # so no value is overwritten before it has moved, then put x in the hole.
    pos = p - 1
    for i in range(size, pos, -1):
        a[i] = a[i - 1]  # viz: shift
    a[pos] = x  # viz: place


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]] + [0]
    p, x = int(data[1 + n]), int(data[2 + n])
    insert_at(a, n, p, x)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
