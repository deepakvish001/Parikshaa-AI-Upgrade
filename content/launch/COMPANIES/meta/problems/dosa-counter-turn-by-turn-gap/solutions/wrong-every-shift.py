import sys


def main():
    data = sys.stdin.read().split()
    n, d = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:]]
    found, longest = 0, 0
    for left in range(n):
        gap, sign = 0, 1
        for right in range(left, n):
            gap += sign * a[right]
            sign = -sign
            if gap == d:
                found += 1
                longest = max(longest, right - left + 1)
    print(found, longest)


main()
