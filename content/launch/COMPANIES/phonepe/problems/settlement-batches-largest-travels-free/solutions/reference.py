import sys


def smallest_heaviest(a, k):
    low, high = 0, sum(a) - sum(sorted(a)[-2:])
    while low < high:
        mid = (low + high) // 2
        batches, total, top, next_top = 1, 0, 0, 0
        for size in a:
            total += size
            if size > top:
                top, next_top = size, top
            elif size > next_top:
                next_top = size
            if total - top - next_top > mid:
                batches += 1
                total = top = size
                next_top = 0
        if batches <= k:  # viz: guess
            high = mid
        else:
            low = mid + 1
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(smallest_heaviest(data[2:], data[1]))


main()
