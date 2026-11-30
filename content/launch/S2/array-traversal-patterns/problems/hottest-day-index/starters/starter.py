import sys


def hottest_day(a):
    # Return the box (0-based index) of the highest temperature.
    # If two days tie, return the first of them.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(hottest_day(a) + 1) + "\n")


main()
