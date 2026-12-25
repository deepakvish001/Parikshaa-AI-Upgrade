import sys


INF = 10**18


def cheapest(total, n, fee, costs=False):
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
    if costs:
        return best
    cuts = [n]
    while cuts[-1] > 0:
        cuts.append(back[cuts[-1]])
    return cuts[::-1]


def track_costs(n, k, a):
    total = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + a[i]
    lo, hi = 0, total[n] ** 2 // (k - 1) + 1
    while lo < hi:
        mid = (lo + hi) // 2
        if len(cheapest(total, n, 2 * mid + 1)) - 1 <= k:
            hi = mid
        else:
            lo = mid + 1
    turned = [total[n] - total[n - i] for i in range(n + 1)]
    front = cheapest(total, n, 2 * lo, True)
    back = cheapest(turned, n, 2 * lo, True)
    return [(front[i] + back[n - i]) // 2 - lo * k for i in range(1, n)]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k = data[0], data[1]
    print(*track_costs(n, k, data[2:2 + n]))


main()
