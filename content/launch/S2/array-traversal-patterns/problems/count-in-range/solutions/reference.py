import sys


def count_in_range(a, lo, hi):
    # Both ends belong to the range, so both tests use <=, joined with "and".
    count = 0
    for i in range(len(a)):
        if lo <= a[i] and a[i] <= hi:  # viz: check
            count += 1  # viz: hit
    return count


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    lo, hi = int(data[1 + n]), int(data[2 + n])
    sys.stdout.write(str(count_in_range(a, lo, hi)) + "\n")


main()
