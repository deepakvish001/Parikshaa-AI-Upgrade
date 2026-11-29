import sys


def print_time(m):
    # Print m minutes as H:MM on one line, for example 65 -> 1:05.
    # This function returns nothing.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    for k in range(1, t + 1):
        print_time(int(data[k]))


main()
