import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q, top = next(data), next(data), next(data)
    d = [next(data) for _ in range(n)]
    for _ in range(q):
        if next(data) == 1:
            i, v = next(data), next(data)
            d[i - 1] = v
            continue
        l, r, g = next(data), next(data), next(data)
        low, high = 0, top + 1
        while low < high:
            mid = (low + high) // 2
            at = mid
            for x in d[l - 1:r]:
                at = min(top, max(0, at + x))
            if at >= g:
                high = mid
            else:
                low = mid + 1
        print(low if low <= top else -1)


main()
