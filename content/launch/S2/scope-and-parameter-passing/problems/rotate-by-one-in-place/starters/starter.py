import sys


def rotate_left_once(a):
    # Move every value one box to the left, and the first value to the last box.
    # Change the list a itself: main prints a after the call. Return nothing.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    rotate_left_once(a)
    sys.stdout.write(" ".join(map(str, a)) + "\n")


main()
