import sys


def hottest_day(a):
    # The box of the highest temperature. Box 0 is a real candidate, and strict >
    # keeps the first day when two days tie.
    best = 0
    for i in range(1, len(a)):
        if a[i] > a[best]:  # viz: check
            best = i  # viz: move
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    sys.stdout.write(str(hottest_day(a) + 1) + "\n")


main()
