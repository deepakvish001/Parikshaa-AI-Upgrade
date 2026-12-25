import sys


def find_book(shelf, code):
    # shelf is the list of codes as they stand now. Return the place from 1, or -1.
    low, high = 0, len(shelf) - 1
    while low <= high:
        mid = (low + high) // 2  # viz: probe
        if shelf[mid] == code:
            return mid + 1
        if code < shelf[mid]:
            high = mid - 1
        else:
            low = mid + 1
    return -1


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    shelf = [int(x) for x in data[2 : 2 + n]]
    for x in data[2 + n : 2 + n + q]:
        print(find_book(shelf, int(x)))


main()
