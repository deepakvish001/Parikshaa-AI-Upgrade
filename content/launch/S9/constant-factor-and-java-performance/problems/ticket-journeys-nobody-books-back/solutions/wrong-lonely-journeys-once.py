import sys


def one_way_bookings(n, src, dst):
    # Return (lonely bookings, two-way pairs).
    booked = set()
    for i in range(n):
        booked.add(src[i] << 30 | dst[i])
    lonely = set()
    both = set()
    for i in range(n):
        a, b = src[i], dst[i]
        back = (b << 30 | a) in booked  # viz: look
        if back:
            both.add(min(a, b) << 30 | max(a, b))
        else:
            lonely.add(a << 30 | b)
    return len(lonely), len(both)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    src = data[1:2 * n + 1:2]
    dst = data[2:2 * n + 2:2]
    print(*one_way_bookings(n, src, dst))


main()
