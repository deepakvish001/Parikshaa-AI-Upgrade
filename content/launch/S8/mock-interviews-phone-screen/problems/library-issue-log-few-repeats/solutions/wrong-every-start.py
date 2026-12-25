import sys


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    book = data[2:]
    best, at = 0, 0
    for left in range(n):
        seen = set()
        repeats = 0
        for right in range(left, n):
            if book[right] in seen:
                repeats += 1
            seen.add(book[right])
            if repeats > k:
                break
            if right - left + 1 > best:
                best, at = right - left + 1, left + 1
    print(best, at)


main()
