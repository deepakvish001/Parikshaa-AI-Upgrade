import sys


def free_time(start, end, bookings):
    # bookings is a list of (l, r). Return (total free, longest free).
    total = longest = 0
    busy_until = start
    for l, r in sorted(bookings):
        l, r = max(l, start), min(r, end)
        if l >= r:
            continue
        if l > busy_until:
            total += l - busy_until  # viz: gap
            longest = max(longest, l - busy_until)
        before, busy_until = busy_until, max(busy_until, r)  # viz: stretch
    total += end - busy_until
    before, longest = longest, max(longest, end - busy_until)  # viz: tail
    return total, longest


def main():
    data = sys.stdin.read().split()
    n, start, end = int(data[0]), int(data[1]), int(data[2])
    bookings = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(n)]
    print(*free_time(start, end, bookings))


main()
