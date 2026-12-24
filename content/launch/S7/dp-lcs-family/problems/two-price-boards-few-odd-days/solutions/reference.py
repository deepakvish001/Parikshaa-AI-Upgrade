import sys


def almost_same(a, b, k):
    n, m = len(a), len(b)
    best = 0
    for shift in range(-(n - 1), m):
        i, j = max(0, -shift), max(0, shift)
        size = min(n - i, m - j)
        odd = 0
        left = 0
        for right in range(size):
            if a[i + right] != b[j + right]:
                odd += 1
            while odd > k:
                if a[i + left] != b[j + left]:
                    odd -= 1
                left += 1
            if right - left + 1 > best:
                best = right - left + 1  # viz: longer
    return best


def main():
    data = sys.stdin.read().split()
    print(almost_same(data[1], data[2], int(data[0])))


main()
