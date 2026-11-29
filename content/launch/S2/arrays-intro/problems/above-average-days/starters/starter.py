import sys


def count_at_or_above(a):
    # Return how many days have a value at or above the average of all days.
    # Tip: avoid decimals; a[i] >= total / n is the same as a[i] * n >= total.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [0] * n
    for i in range(n):
        a[i] = int(data[1 + i])
    sys.stdout.write(str(count_at_or_above(a)) + "\n")


main()
