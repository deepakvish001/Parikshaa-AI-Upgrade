import sys


def seat_of(value, old):
    smaller = sum(1 for v in old if v < value)
    equal = sum(1 for v in old if v == value)
    if len(old) == 1:
        return 0.5
    places = range(smaller, smaller + equal)
    return sum(places) / equal / (len(old) - 1)


def new_seat(x, old):
    if x in old:
        return seat_of(x, old)
    if x < min(old):
        return 0.0
    if x > max(old):
        return 1.0
    a = max(v for v in old if v < x)
    b = min(v for v in old if v > x)
    low, high = seat_of(a, old), seat_of(b, old)
    return low + (high - low) * (x - a) / (b - a)


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    at = 1
    for _ in range(data[0]):
        n, m = data[at], data[at + 1]
        at += 2
        old = data[at:at + n]
        at += n
        new = data[at:at + m]
        at += m
        print(" ".join("%.6f" % seat_of(v, old) for v in old))
        print(" ".join("%.6f" % new_seat(x, old) for x in new))


main()
