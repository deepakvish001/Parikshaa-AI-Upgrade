import sys


def swap_ends(a):
    # Swap the first and the last box. temp keeps a copy of box 0 so it is not lost.
    n = len(a)
    temp = a[0]  # viz: keep
    a[0] = a[n - 1]  # viz: first
    a[n - 1] = temp  # viz: last


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] * n
    for i in range(n):
        a[i] = int(data[1 + i])  # viz: read
    swap_ends(a)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
