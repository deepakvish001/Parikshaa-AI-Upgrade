import sys


def total_sales(a):
    # Add every day's sales. Python ints never overflow; C++ and Java need 64-bit here.
    total = 0
    for i in range(len(a)):
        total += a[i]  # viz: add
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(total_sales(a)) + "\n")


main()
