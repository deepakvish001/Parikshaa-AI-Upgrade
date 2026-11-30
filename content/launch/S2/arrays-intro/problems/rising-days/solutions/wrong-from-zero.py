import sys


# Wrong: starts the loop at i = 0. Then day 1 is compared with a[-1], which Python reads as
# the LAST day, so day 1 is counted whenever it is warmer than the last day.
def count_rising_days(a):
    n = len(a)
    count = 0
    for i in range(n):
        if a[i] > a[i - 1]:
            count += 1
    return count


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(count_rising_days(a)) + "\n")


main()
