import sys


def full_days(a, d, b):
    low, high = 0, b // a
    while low < high:
        mid = (low + high + 1) // 2
        cost = mid * a + d * mid * (mid - 1) / 2
        if cost <= b:
            low = mid
        else:
            high = mid - 1
    return low


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    for c in range(data[0]):
        print(full_days(*data[1 + 3 * c:4 + 3 * c]))


main()
