import sys


def longest_run(n, k, book):
    # book is the issue log. Return (length, start), start counted from 1.
    inside = [0] * 100001
    repeats, left, best, at = 0, 0, 0, 0
    for right in range(n):
        if inside[book[right]] > 0:
            repeats += 1
        inside[book[right]] += 1  # viz: add
        while repeats > k:
            inside[book[left]] -= 1
            if inside[book[left]] > 0:
                repeats -= 1
            left += 1  # viz: drop
        if right - left + 1 >= best:
            best, at = right - left + 1, left + 1
    return best, at


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    print(*longest_run(n, k, [int(x) for x in data[2:]]))


main()
