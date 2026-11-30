import sys


def print_numbered(a):
    # Box i holds item number i + 1: people count from 1, boxes from 0.
    n = len(a)
    for i in range(n):
        sys.stdout.write(str(i + 1) + ": " + str(a[i]) + "\n")  # viz: line


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] * n
    for i in range(n):
        a[i] = int(data[1 + i])
    print_numbered(a)


main()
