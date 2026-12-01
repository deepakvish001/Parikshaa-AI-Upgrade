import sys


def at_most(a, lim):
    # Stretches with at most lim odd house numbers, counted by the delivery where they end.
    if lim < 0:
        return 0
    odd = 0   # odd house numbers in the window a[left..right]
    left = 0
    total = 0
    for right in range(len(a)):
        if a[right] % 2 != 0:
            odd += 1
        while odd > lim:
            if a[left] % 2 != 0:
                odd -= 1
            left += 1
        total += right - left + 1   # viz: add
    return total


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    ans = at_most(a, k) - at_most(a, k - 1)
    print(ans)


main()
