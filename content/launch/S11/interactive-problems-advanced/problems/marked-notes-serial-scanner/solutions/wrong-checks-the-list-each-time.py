import sys
from bisect import bisect_left

MARKED = []
STATE = [0, 0]


def ask(l, r):
    STATE[0] += 1
    if STATE[0] > STATE[1]:
        print("Too many questions")
        sys.exit(0)
    at = bisect_left(MARKED, l)
    return at < len(MARKED) and MARKED[at] <= r


def find_marked(n, k):
    size = 1
    while k * size * 2 <= n:
        size *= 2
    found = []
    start = 1
    while len(found) < k:
        lo, hi = start, min(n, start + size - 1)
        if not ask(lo, hi):  # viz: block
            start = hi + 1
            continue
        while lo < hi:
            mid = (lo + hi) // 2
            if ask(lo, mid):  # viz: half
                hi = mid
            else:
                lo = mid + 1
        if lo not in found:
            found.append(lo)
        start = lo + 1
    return found


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    MARKED.extend(int(x) for x in data[2:2 + k])
    level = (n // k).bit_length() - 1
    STATE[1] = k * (level + 3)
    print(*find_marked(n, k))


main()
