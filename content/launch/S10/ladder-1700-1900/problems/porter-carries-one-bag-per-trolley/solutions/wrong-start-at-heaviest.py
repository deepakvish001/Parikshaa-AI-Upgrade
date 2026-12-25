import sys


def smallest_limit(n, m, w):
    low, high = max(w), sum(w)
    while low < high:
        mid = (low + high) // 2
        used, total, top = 1, 0, 0
        for x in w:
            total += x
            if x > top:
                top = x
            if total - top > mid:
                used += 1
                total = top = x
        if used <= m:
            high = mid  # viz: fits
        else:
            low = mid + 1  # viz: tight
    return low


def main():
    data = sys.stdin.read().split()
    n, m = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:]]
    print(smallest_limit(n, m, w))


main()
