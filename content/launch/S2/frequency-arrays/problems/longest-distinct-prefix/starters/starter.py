import sys


def longest_distinct_prefix(a):
    # Return the length of the longest prefix of a (starting at a[0]) with no repeated value.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(longest_distinct_prefix(a)) + "\n")


main()
