import sys


def longest_block(n, c, limit, a, d):
    plays = {}
    total = left = best = 0
    for right in range(n):
        x = a[right]
        plays[x] = plays.get(x, 0) + 1
        total += d[right]
        while plays[x] > c or total > limit:
            plays[a[left]] -= 1
            total -= d[left]
            left += 1
        best = max(best, right - left + 1)  # viz: add
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, c, limit = data[:3]
    print(longest_block(n, c, limit, data[3:3 + n], data[3 + n:]))


main()
