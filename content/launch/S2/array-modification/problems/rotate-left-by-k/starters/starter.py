import sys


def rotate_left(a, k):
    # Return a new list: the duty list after k days (rotate a left by k).
    # Do not change a. k can be much bigger than len(a).
    n = len(a)
    b = [0] * n
    # TODO: your code here
    return b


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    b = rotate_left(a, k)
    sys.stdout.write(" ".join(map(str, b)) + "\n")


main()
