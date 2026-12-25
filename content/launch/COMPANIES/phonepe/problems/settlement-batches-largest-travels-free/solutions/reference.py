import sys


def smallest_heaviest(a, k):
    low, high = 0, sum(a) - max(a)
    while low < high:
        mid = (low + high) // 2
        batches, total, top = 1, 0, 0
        for size in a:
            total += size
            if size > top:
                top = size
            if total - top > mid:
                batches += 1
                total = top = size
        if batches <= k:  # viz: guess
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(smallest_heaviest(data[2:], data[1]))


main()
