import sys


def biggest_jump(a):
    # Return the biggest jump between two neighbours: the size of a[i] - a[i - 1], up or down.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(biggest_jump(a)) + "\n")


main()
