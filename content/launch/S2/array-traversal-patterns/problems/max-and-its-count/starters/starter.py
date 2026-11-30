import sys


def max_and_its_count(a):
    # Return two numbers: the biggest value in a, and how many times it appears.
    # TODO: your code here
    return 0, 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    best, count = max_and_its_count(a)
    sys.stdout.write(str(best) + " " + str(count) + "\n")


main()
