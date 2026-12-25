import sys
from bisect import bisect_left


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    borders = []
    for _ in range(q):
        if next(data) == 1:
            l, r = next(data), next(data)
            for x in (l, r + 1):
                i = bisect_left(borders, x)
                if i < len(borders) and borders[i] == x:
                    del borders[i]
                else:
                    borders.insert(i, x)
            continue
        k, start, here, answer = next(data), 1, True, -1
        for x in borders + [n + 1]:
            if here:
                if k <= x - start:
                    answer = start + k - 1
                    break
                k -= x - start
            start, here = x, not here
        print(answer)


main()
