import sys


def smallest_limit(n, m, w):
    low, high = 0, sum(w)
    while low < high:
        mid = (low + high) // 2
        used, total, hand = 1, 0, False
        for x in w:
            if total + x <= mid:
                total += x
            elif not hand:
                hand = True
            else:
                used += 1
                total, hand = (x, False) if x <= mid else (0, True)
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
