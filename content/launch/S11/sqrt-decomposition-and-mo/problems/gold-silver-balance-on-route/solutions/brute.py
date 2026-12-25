import sys


def main():
    data = iter(sys.stdin.read().split())
    n, q = int(next(data)), int(next(data))
    year = [int(next(data)) for _ in range(n)]
    metal = next(data)
    up = [0, 0] + [int(next(data)) for _ in range(n - 1)]
    for _ in range(q):
        u, v = int(next(data)), int(next(data))
        above = []
        x = u
        while x:
            above.append(x)
            x = up[x]
        place = {r: i for i, r in enumerate(above)}
        rooms = []
        x = v
        while x not in place:
            rooms.append(x)
            x = up[x]
        rooms += above[:place[x] + 1]
        lead = {}
        for r in rooms:
            y = year[r - 1]
            lead[y] = lead.get(y, 0) + (1 if metal[r - 1] == "G" else -1)
        print(sum(1 for v_ in lead.values() if v_ == 0))


main()
