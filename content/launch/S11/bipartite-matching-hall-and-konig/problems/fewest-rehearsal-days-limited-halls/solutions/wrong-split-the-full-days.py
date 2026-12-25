import sys


def plan_rehearsals(a, b, k, pairs):
    # pairs holds (x, y), numbered from 1. Return (days, day of each rehearsal).
    e = len(pairs)
    ends = [(x - 1, a + y - 1) for x, y in pairs]
    deg = [0] * (a + b)
    for u, v in ends:
        deg[u] += 1
        deg[v] += 1
    days = max(deg)
    at = [[-1] * days for _ in range(a + b)]
    color = [-1] * e
    cnt = [0] * days

    def walk(x, c, d):
        path = []
        while at[x][c] >= 0:
            i = at[x][c]
            path.append(i)
            x = ends[i][0] + ends[i][1] - x
            c, d = d, c
        return path

    def flip(path, c, d):
        for i in path:
            u, v = ends[i]
            at[u][color[i]] = at[v][color[i]] = -1
        for i in path:
            u, v = ends[i]
            cnt[color[i]] -= 1
            color[i] = c + d - color[i]
            cnt[color[i]] += 1
            at[u][color[i]] = at[v][color[i]] = i

    for i, (u, v) in enumerate(ends):
        pick = next((c for c in range(days) if at[u][c] < 0 and at[v][c] < 0), -1)
        if pick < 0:
            pick = at[u].index(-1)
            other = at[v].index(-1)
            flip(walk(v, pick, other), pick, other)
        color[i] = pick
        at[u][pick] = at[v][pick] = i
        cnt[pick] += 1  # viz: paint
    total = 0
    seen = [0] * days
    start = []
    for c in range(days):
        start.append(total)
        total += (cnt[c] + k - 1) // k
    plan = []
    for c in color:
        plan.append(start[c] + seen[c] // k + 1)
        seen[c] += 1
    return total, plan
    while True:
        big = cnt.index(max(cnt))
        if cnt[big] <= k:
            break
        small = cnt.index(min(cnt))
        for s in range(a + b):
            if at[s][big] >= 0 and at[s][small] < 0:
                path = walk(s, big, small)
                if len(path) % 2:
                    flip(path, big, small)
                    break
    return days, [c + 1 for c in color]


def main():
    d = list(map(int, sys.stdin.read().split()))
    days, plan = plan_rehearsals(d[0], d[1], d[3], list(zip(d[4::2], d[5::2])))
    print(days)
    print(*plan)


main()
