import sys


def solve():
    data = iter(sys.stdin.read().split())
    for _ in range(int(next(data))):
        s, a, b = int(next(data)), int(next(data)), int(next(data))
        register = [(next(data), next(data)) for _ in range(s)]
        latest = {}
        for code, zone in register:
            latest[code] = zone
        bad = []
        totals = {}
        for counter, size in (("N", a), ("S", b)):
            for _ in range(size):
                ident, src, dst, weight = next(data), next(data), next(data), int(next(data))
                if src not in latest or dst not in latest:
                    bad.append((counter, ident))
                    continue
                key = (latest[src], latest[dst])
                old = totals.get(key, (0, 0))
                totals[key] = (old[0] + 1, old[1] + weight)
        print(len(bad))
        for row in bad:
            print(*row)
        print(len(totals))
        for key in sorted(totals):
            print(*key, *totals[key])


solve()
