import sys
from bisect import bisect_left, bisect_right


def boss_seats(years):
    # Return for every place the place of the boss (places start at 1).
    n = len(years)
    table = [years]
    width = 1
    while 2 * width <= n:
        table.append(list(map(max, table[-1][:-width], table[-1][width:])))
        width *= 2
    seats = {}
    for i, value in enumerate(years):
        seats.setdefault(value, []).append(i)
    boss = [0] * n
    groups = [(0, n - 1, 0)]
    while groups:
        lo, hi, above = groups.pop()
        level = (hi - lo + 1).bit_length() - 1
        top = max(years[lo : hi + 1])
        for i in range(lo, hi + 1):
            if years[i] > top:
                top = years[i]
        places = seats[top]
        first = bisect_left(places, lo)
        end = bisect_right(places, hi)
        head = places[(first + end - 1) // 2]
        boss[head] = above  # viz: head
        if head < hi:
            groups.append((head + 1, hi, head + 1))
        if lo < head:
            groups.append((lo, head - 1, head + 1))
    return boss


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    print(*boss_seats(data[1:]))


main()
