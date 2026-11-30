import sys


def total_sales(a):
    # Return the sum of all the numbers in a.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(total_sales(a)) + "\n")


main()
