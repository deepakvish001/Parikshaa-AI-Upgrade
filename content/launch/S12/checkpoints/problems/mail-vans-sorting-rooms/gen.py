import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

kind = A[1]
rooms, vans = [], []
if kind in ("small", "line", "night", "stay"):
    n = rng.randint(2, A[2])
    base = rng.choice([0, 1400]) if kind == "night" else 0
    for _ in range(n):
        if kind == "night":
            o, c = rng.choice([(0, 10), (1420, 1440), (0, 1440), (5, 25), (1430, 1435)])
            rooms.append((rng.randint(0, 25), o, c))
        else:
            o, c = rng.choice([(0, 1440), (0, 1440), (0, 20), (10, 40)])
            rooms.append((rng.choice([0, 0, rng.randint(1, 30)]), o, c))
    start, goal = rng.sample(range(1, n + 1), 2)
    if rng.random() < 0.05:
        goal = start
    begin = base + rng.randint(0, 20)
    if kind in ("line", "stay"):
        rest = [v for v in range(1, n + 1) if v not in (start, goal)]
        rng.shuffle(rest)
        way = [start] + rest + ([goal] if goal != start else [])
        vans.append((base + rng.randint(0, 60), rng.randint(1, 40), rng.randint(1, 4), way))
    for _ in range(rng.randint(0, A[3])):
        route = [rng.randint(1, n) for _ in range(rng.randint(2, 4))]
        vans.append((base + rng.randint(0, 60), rng.randint(1, 40), rng.randint(1, 4), route))
    vans = [(f, p, r, route, [rng.randint(1, 20) for _ in route[1:]]) for f, p, r, route in vans]
elif kind == "web":
    n = A[2]
    for _ in range(n):
        o = rng.randint(0, 700)
        rooms.append((rng.randint(0, 500), o, rng.randint(o + 100, 1440)))
    start, goal, begin = 1, n, rng.randint(0, 10**6)
    for i in range(A[3]):
        route = [rng.randint(1, n) for _ in range(A[4])]
        if i < n - 1:
            route[0], route[1] = i + 1, i + 2
        vans.append((rng.randint(0, 10**6), rng.randint(1, 3000), 10**6, route, [rng.randint(1, 1000) for _ in route[1:]]))
    rng.shuffle(vans)
elif kind == "slow":
    n = A[2]
    rooms = [(100000, 700, 701) for _ in range(n)]
    start, goal, begin = 1, n, 10**6
    vans = [(10**6, 10**6, 10**6, [i, i + 1], [10**6]) for i in range(1, n)]
elif kind == "clock":
    n = A[2]
    rooms = [(1, 0, 1440) for _ in range(n)]
    start, goal, begin = 1, n, 900000
    vans = [(0, 1, 10**6, [i, i + 1], [1]) for i in range(1, n)]
elif kind == "rail":
    n = A[2]
    rooms = [(rng.randint(500, 1000), 600, 610) for _ in range(n)]
    start, goal, begin = 1, n, 0
    vans = [(5, 7, 3, list(range(1, n + 1)), [rng.randint(1, 50) for _ in range(n - 1)])]
    for i in range(1, n, 3):
        vans.append((rng.randint(0, 1000), 100, 10**6, [i, min(n, i + 2)], [rng.randint(1, 100)]))
elif kind == "hub":
    n = A[2]
    rooms = [(rng.randint(0, 5), 0, 1440) for _ in range(n)]
    start, goal, begin = 1, n, 0
    for i in range(A[3]):
        other = rng.randint(2, n)
        vans.append((rng.randint(0, 10**6), rng.randint(1, 10**6), rng.randint(1, 100), [1, other, 1], [rng.randint(1, 10**6), rng.randint(1, 10**6)]))
print(len(rooms), len(vans), start, goal, begin)
for room in rooms:
    print(*room)
for f, p, r, route, drive in vans:
    print(len(route), f, p, r)
    print(*route)
    print(*drive)
