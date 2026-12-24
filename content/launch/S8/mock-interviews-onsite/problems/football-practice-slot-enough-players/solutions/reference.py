import sys


def earliest_slot(n, k, d, T, busy):
    # busy: list of (p, a, e). Return the earliest start or -1.
    events = []
    for _, a, e in busy:
        events.append((a, 1))
        events.append((e, -1))
    events.sort()
    events.append((T, 0))
    away, last, start = 0, 0, 0
    for time, change in events:
        if time > last:
            if n - away < k:
                start = time
            elif time - start >= d:
                return start
            last = time
        away += change  # viz: event
    return -1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, d, T, b = data[:5]
    busy = [tuple(data[5 + 3 * i:8 + 3 * i]) for i in range(b)]
    print(earliest_slot(n, k, d, T, busy))


main()
