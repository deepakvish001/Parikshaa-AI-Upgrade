import sys


def least_minutes(t, l, r):
    # Return the smallest total number of minutes.
    n = len(t)
    total = sum(t)
    forward = backward = True
    gap = None
    for i in range(n):
        j = (i + 1) % n
        first = l[j]
        second = r[i]
        total += min(first, second)  # viz: pair
        if first >= second:
            forward = False
        if second >= first:
            backward = False
        if gap is None or abs(first - second) < gap:
            gap = abs(first - second)
    if forward or backward:
        total += gap
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(least_minutes(data[1::3], data[2::3], data[3::3]))


main()
