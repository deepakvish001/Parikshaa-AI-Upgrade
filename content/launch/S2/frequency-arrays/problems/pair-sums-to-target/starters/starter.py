import sys


def count_pairs(a, target):
    # Return how many pairs i < j have a[i] + a[j] == target.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n, target = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    sys.stdout.write(str(count_pairs(a, target)) + "\n")


main()
