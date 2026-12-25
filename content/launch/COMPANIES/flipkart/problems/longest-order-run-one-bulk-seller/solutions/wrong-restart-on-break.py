import sys


def longest_run(n, k, seller):
    # Return (length, start) of the longest run with at most one heavy seller.
    count = [0] * 100001
    heavy = left = best = start = 0
    for r in range(n):
        count[seller[r]] += 1
        if count[seller[r]] == k + 1:
            heavy += 1
        if heavy > 1:
            while left < r:
                if count[seller[left]] == k + 1:
                    heavy -= 1
                count[seller[left]] -= 1
                left += 1
        if r - left + 1 > best:  # viz: check
            best, start = r - left + 1, left + 1
    return best, start


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    seller = [int(x) for x in data[2:2 + n]]
    print(*longest_run(n, k, seller))


main()
