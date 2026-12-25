import sys


def min_threads(n, S, p, w):
    pieces = [[] for _ in range(n + 1)]
    threads = 0

    def pairs(items, skip):
        low, high, made = 0, len(items) - 1, 0
        while True:
            if low == skip:
                low += 1
            if high == skip:
                high -= 1
            if low >= high:
                return made
            nxt = low + 1
            if nxt == skip:
                nxt += 1
            if nxt > high or items[low] + items[nxt] > S:
                return made
            made += 1
            low = nxt + 1

    for v in range(n, 0, -1):
        items = sorted(pieces[v])
        size = len(items)
        most = pairs(items, -1)
        up = 0
        if v > 1 and size and pairs(items, size - 1) == most:
            low, high = 0, size - 1
            while low < high:
                mid = (low + high) // 2
                if pairs(items, mid) == most:
                    high = mid
                else:
                    low = mid + 1
            up = items[low]
            threads += size - 1 - most
        else:
            threads += size - most
        if v > 1:
            length = up + w[v]
            if length > S:
                threads += 1
                length = w[v]
            pieces[p[v]].append(length)  # viz: point
    return threads


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, S = data[:2]
    print(min_threads(n, S, [0, 0] + data[2::2], [0, 0] + data[3::2]))


main()
