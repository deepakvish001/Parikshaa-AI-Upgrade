import sys


def solve():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        p, r = int(next(data)), int(next(data))
        parcels = [(next(data), next(data), int(next(data))) for _ in range(p)]
        trains = [(next(data), next(data)) for _ in range(r)]
        rows = []
        for city in set(c for _, c, _ in parcels):
            stops = set(tr for tr, c in trains if c == city)
            if not stops:
                continue
            waiting = [w for _, c, w in parcels if c == city]
            rows.append((city, len(waiting), len(stops), len(waiting) * len(stops), sum(waiting)))
        rows.sort(key=lambda x: (-x[3], x[0]))
        print(len(rows))
        for row in rows:
            print(*row)


solve()
