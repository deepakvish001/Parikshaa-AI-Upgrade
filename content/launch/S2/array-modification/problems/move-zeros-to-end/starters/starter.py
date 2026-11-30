import sys


def move_zeros_to_end(a):
    # Move every 0 in a to the end, keeping the other values in their old order.
    # Change a itself: main prints a after the call. Return nothing.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(v) for v in data[1:1 + n]]
    move_zeros_to_end(a)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
