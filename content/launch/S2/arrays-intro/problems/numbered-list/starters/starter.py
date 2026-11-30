import sys


def print_numbered(a):
    # Print one line per item: its number (starting at 1), a colon, a space, and its price.
    # Use sys.stdout.write(...) or print(...).
    # TODO: your code here
    return


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] * n
    for i in range(n):
        a[i] = int(data[1 + i])
    print_numbered(a)


main()
