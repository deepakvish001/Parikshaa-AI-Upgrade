import sys


def print_pairs(a):
    # Print the first with the last, the second with the second-last, and so on, one pair per line.
    # If the number of students is odd, print the middle one alone on the last line.
    # TODO: your code here
    pass


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] * n
    for i in range(n):
        a[i] = int(data[1 + i])
    print_pairs(a)


main()
