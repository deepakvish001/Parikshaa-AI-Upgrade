import sys


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, m, start, goal, begin = [next(data) for _ in range(5)]
    rooms = [(next(data), next(data), next(data)) for _ in range(n)]
    vans = []
    for _ in range(m):
        k, f, p, r = [next(data) for _ in range(4)]
        route = [next(data) - 1 for _ in range(k)]
        drive = [next(data) for _ in range(k - 1)]
        vans.append((f, p, r, route, drive))
    big = 10 ** 18
    best = [big] * n
    best[start - 1] = begin
    memo = {}

    def ready(v):
        key = (v, best[v])
        if key not in memo:
            left, o, c = rooms[v]
            t = best[v]
            while left > 0:
                day = t // 1440
                low, high = max(t, day * 1440 + o), day * 1440 + c
                if low < high:
                    take = min(left, high - low)
                    left -= take
                    t = low + take
                if left > 0:
                    t = (day + 1) * 1440
            memo[key] = t
        return memo[key]

    changed = True
    while changed:
        changed = False
        for f, p, r, route, drive in vans:
            for j in range(r):
                time = f + j * p
                aboard = False
                for x, v in enumerate(route):
                    if aboard and time < best[v]:
                        best[v] = time
                        changed = True
                    if x == len(route) - 1:
                        break
                    if not aboard and best[v] < big and ready(v) <= time:
                        aboard = True
                    time += drive[x]
    print(best[goal - 1] if best[goal - 1] < big else -1)


main()
