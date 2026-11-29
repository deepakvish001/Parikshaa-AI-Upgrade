import sys


def count_rising_days(a):
    # Return how many days, from day 2 on, are strictly warmer than the day before.
    n = len(a)
    count = 0
    # TODO: your code here
    return count


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(count_rising_days(a)) + "\n")


main()
