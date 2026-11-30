import sys


def count_rising_days(a):
    # Count the days, from day 2 on, that are strictly warmer than the day before.
    n = len(a)
    count = 0
    for i in range(1, n):
        if a[i] > a[i - 1]:  # viz: compare
            count += 1  # viz: rise
    return count


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(count_rising_days(a)) + "\n")


main()
