import sys


INF = 10**18


def cheapest(total, n, fee):
    # Any number of gangs, each costs fee more (all costs doubled). Return the cuts of one best plan.
    best = [0] * (n + 1)
    high = [0] * (n + 1)
    back = [0] * (n + 1)
    hull = [0] * (n + 2)
    since = [0] * (n + 2)
    head, tail = 0, 1
    for v in range(1, n + 1):
        x = total[v]
        while head + 1 < tail and since[head + 1] <= x:
            head += 1
        u = hull[head]
        back[v] = u
        best[v] = best[u] + 2 * (x - total[u]) ** 2 + fee
        high[v] = y = best[v] + 2 * x * x
        while True:
            u = hull[tail - 1]
            t = -((high[u] - y) // (4 * (x - total[u])))
            if tail - 1 > head and t <= since[tail - 1]:
                tail -= 1
            else:
                break
        hull[tail] = v
        since[tail] = t
        tail += 1
    cuts = [n]
    while cuts[-1] > 0:
        cuts.append(back[cuts[-1]])
    return cuts[::-1]


def best_plan(total, n, k):
    # The cuts of one best plan with exactly k gangs.
    lo, hi = 0, total[n] ** 2 // (k - 1) + 1
    while lo < hi:
        mid = (lo + hi) // 2
        if len(cheapest(total, n, 2 * mid + 1)) - 1 <= k:
            hi = mid
        else:
            lo = mid + 1
    few = cheapest(total, n, 2 * lo + 1)
    if len(few) - 1 == k:
        return few
    many = cheapest(total, n, 2 * lo - 1)
    extra = len(many) - 1 - k
    j = 0
    while few[j + 1] < many[j + 1 + extra]:
        j += 1
    return few[:j + 1] + many[j + 1 + extra:]


def near_rows(total, k, cut):
    # rows[s][v - cut[s - 1]]: least cost of s gangs on the first v trees, for v from cut[s - 1] to cut[s + 1]
    rows = [[0] + [INF] * cut[1]]
    for s in range(1, k + 1):
        before = rows[-1]
        first = cut[max(s - 2, 0)]
        lo, hi = cut[s - 1], cut[min(s + 1, k)]
        hull, high, since = [], [], []
        head = 0
        u = first
        row = []
        for v in range(lo, hi + 1):
            while u < v and u <= cut[s]:
                if before[u - first] < INF:
                    y = before[u - first] + total[u] ** 2
                    t = 0
                    while len(hull) > head:
                        t = -((high[-1] - y) // (2 * (total[u] - total[hull[-1]])))
                        if len(hull) - 1 > head and t <= since[-1]:
                            hull.pop()
                            high.pop()
                            since.pop()
                        else:
                            break
                    hull.append(u)
                    high.append(y)
                    since.append(t)
                u += 1
            while head + 1 < len(hull) and since[head + 1] <= total[v]:
                head += 1
            if head < len(hull):
                b = hull[head]
                row.append(before[b - first] + (total[v] - total[b]) ** 2)
            else:
                row.append(INF)
        rows.append(row)  # viz: row
    return rows


def track_costs(n, k, a):
    # Return the least total for a track after tree 1, 2, ..., n - 1.
    total = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + a[i]
    cut = best_plan(total, n, k)
    front = near_rows(total, k, cut)
    turned = [total[n] - total[n - i] for i in range(n + 1)]
    back = near_rows(turned, k, [n - c for c in reversed(cut)])
    answer = [INF] * (n + 1)
    for s in range(1, k):
        rest = back[k - s]
        for v in range(cut[s - 1], cut[s + 1] + 1):
            cost = front[s][v - cut[s - 1]] + rest[cut[s + 1] - v]
            if cost < answer[v]:
                answer[v] = cost
    return answer[1:n]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k = data[0], data[1]
    print(*track_costs(n, k, data[2:2 + n]))


main()
