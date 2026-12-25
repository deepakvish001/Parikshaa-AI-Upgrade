import sys


def solve():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        l, v, limit = int(next(data)), int(next(data)), int(next(data))
        letters = [(next(data), next(data), int(next(data))) for _ in range(l)]
        vans = [(next(data), next(data), int(next(data))) for _ in range(v)]
        by_office = {}
        for van, office, at in vans:
            by_office.setdefault(office, []).append((at, van))
        for letter, office, posted in letters:
            best = None
            for at, van in by_office.get(office, []):
                if posted <= at <= posted + limit and (best is None or at < best[0]):
                    best = (at, van)
            if best is None:
                print(letter, -1, -1)
            else:
                print(letter, best[1], best[0] - posted)


solve()
