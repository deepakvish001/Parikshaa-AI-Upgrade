import sys


def is_leap(y):
    # Return True if y is a leap year (rules: 400, then 100, then 4).
    # TODO: your code here
    return False


def count_leap_years(y1, y2):
    # Return how many years from y1 to y2 (both included) are leap years. Tip: use is_leap.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        y1, y2 = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        out.append(str(count_leap_years(y1, y2)))
    sys.stdout.write("\n".join(out) + "\n")


main()
