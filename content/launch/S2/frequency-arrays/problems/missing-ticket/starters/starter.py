import sys


def find_missing(n, tickets):
    # tickets holds n - 1 different numbers from 1 to n. Return the one that is missing.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    tickets = [int(x) for x in data[1:n]]
    sys.stdout.write(str(find_missing(n, tickets)) + "\n")


main()
