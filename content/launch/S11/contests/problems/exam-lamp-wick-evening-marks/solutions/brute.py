import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    t, w = [data[1]], [data[2]]
    lo, hi = [0], [0]
    for i in range(n - 1):
        a, b, c, d = data[3 + 4 * i:7 + 4 * i]
        t.append(a)
        w.append(b)
        lo.append(c)
        hi.append(d)
    spread = sum(max(abs(x), abs(y)) for x, y in zip(lo, hi))
    low, high = min(t) - spread, max(t) + spread
    best = {v: w[0] * abs(v - t[0]) for v in range(low, high + 1)}
    came = []
    for i in range(1, n):
        now, back = {}, {}
        for v in range(low, high + 1):
            for u in range(v - hi[i], v - lo[i] + 1):
                if u in best and (v not in now or best[u] < now[v]):
                    now[v], back[v] = best[u], u
            if v in now:
                now[v] += w[i] * abs(v - t[i])
        best = now
        came.append(back)
    v = min(best, key=best.get)
    print(best[v])
    path = [v]
    for back in reversed(came):
        path.append(back[path[-1]])
    print(*path[::-1])


main()
