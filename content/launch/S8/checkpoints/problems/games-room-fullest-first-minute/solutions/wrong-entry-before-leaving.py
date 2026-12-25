import sys


def fullest(visits):
    # visits is a list of (in, out). Return (largest number inside, first such minute).
    events = []
    for start, end in visits:
        events.append((start, 1))
        events.append((end, -1))
    events.sort(key=lambda e: (e[0], -e[1]))
    inside, best, when = 0, 0, 0
    for i, (minute, change) in enumerate(events):
        inside += change
        if inside > best:  # viz: event
            best, when = inside, minute
    return best, when


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    visits = [(data[1 + 2 * i], data[2 + 2 * i]) for i in range(n)]
    print(*fullest(visits))


main()
