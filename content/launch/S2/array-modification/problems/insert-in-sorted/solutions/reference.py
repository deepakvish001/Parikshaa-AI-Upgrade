import sys


def insert_in_sorted(a, size, x):
    # a holds size values in non-decreasing order, plus one free box at the end.
    # Shift every value bigger than x one box right, from the end, then put x in the hole.
    i = size - 1
    while i >= 0 and a[i] > x:
        a[i + 1] = a[i]  # viz: shift
        i -= 1
    a[i + 1] = x  # viz: place
    return i + 1


def main():
    data = sys.stdin.buffer.read().split()
    n, x = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]] + [0]
    p = insert_in_sorted(a, n, x)
    sys.stdout.write(str(p + 1) + "\n" + " ".join(map(str, a)) + "\n")


main()
