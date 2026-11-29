import sys


# Wrong: uses < on both sides, so entries exactly equal to L or R are not counted.
def count_in_range(a, lo, hi):
    count = 0
    for i in range(len(a)):
        if lo < a[i] and a[i] < hi:
            count += 1
    return count


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    lo, hi = int(data[1 + n]), int(data[2 + n])
    sys.stdout.write(str(count_in_range(a, lo, hi)) + "\n")


main()
