import sys


def lonely_token(page, size):
    # page is sorted; every number is there twice except one. Return that one.
    lo, hi = 0, size - 1
    while lo < hi:
        mid = (lo + hi) // 2
        mid -= mid % 2
        if page[mid] == page[mid + 1]:  # viz: probe
            lo = mid + 2
        else:
            hi = max(lo, mid - 2)
    return page[lo]


def main():
    data = iter(map(int, sys.stdin.read().split()))
    pages = []
    for _ in range(next(data)):
        k = next(data)
        pages.append([next(data) for _ in range(k)])
    q = next(data)
    out = []
    for _ in range(q):
        page = pages[next(data) - 1]
        out.append(lonely_token(page, len(page)))
    print("\n".join(map(str, out)))


main()
