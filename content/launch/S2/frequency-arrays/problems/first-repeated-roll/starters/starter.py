import sys

MAXV = 1000000
cnt = [0] * (MAXV + 1)  # one box per roll number 0..MAXV


def first_repeated(rolls):
    # Return the first roll number (in scan order) that is scanned for the second time,
    # or -1 if no roll number is scanned twice.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    rolls = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(first_repeated(rolls)) + "\n")


main()
