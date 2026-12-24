import sys


def choose_kit(B, counters):
    left, total = B, 0
    later = [min(p for p, h in items) for items in counters]
    for i, items in enumerate(counters):
        room = left - sum(later[i + 1:])
        fits = [(h, -p) for p, h in items if p <= room]
        if not fits:
            return -1
        h, p = max(fits)
        total, left = total + h, left + p
    return total


def main():
    data = iter(map(int, sys.stdin.read().split()))
    c, B = next(data), next(data)
    counters = []
    for _ in range(c):
        k = next(data)
        counters.append([(next(data), next(data)) for _ in range(k)])
    print(choose_kit(B, counters))


main()
