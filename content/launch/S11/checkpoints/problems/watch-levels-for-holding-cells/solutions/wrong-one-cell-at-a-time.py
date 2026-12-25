import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, m, r = data[:4]
    at = 4
    cost = []
    for i in range(n):
        cost.append(data[at:at + k])
        at += k
    near = [[] for _ in range(n)]
    for j in range(m):
        a, b, w = data[at:at + 3]
        at += 3
        near[a - 1].append((b - 1, w))
        near[b - 1].append((a - 1, w))
    limits = [data[at + 3 * j:at + 3 * j + 3] for j in range(r)]
    x = [0] * n
    for _ in range(n * k + 2):
        changed = False
        for a, b, d in limits:
            if x[a - 1] - d > x[b - 1]:
                x[b - 1] = x[a - 1] - d
                changed = True
        if not changed:
            break
        if max(x) >= k:
            break
    if changed or max(x) >= k:
        print(-1)
        return
    low = [-10**9] * n
    changed = True
    while changed:
        changed = False
        for i in range(n):
            lo, hi = 0, k - 1
            for a, b, d in limits:
                if a - 1 == i:
                    hi = min(hi, x[b - 1] + d)
                if b - 1 == i:
                    lo = max(lo, x[a - 1] - d)
            price = lambda t: cost[i][t] + sum(w * abs(t - x[j]) for j, w in near[i])
            best = x[i]
            for t in range(lo, hi + 1):
                if price(t) < price(best):
                    best = t
            if best != x[i]:
                x[i] = best
                changed = True
    total = sum(cost[i][x[i]] for i in range(n))
    total += sum(w * abs(x[i] - x[j]) for i in range(n) for j, w in near[i]) // 2
    print(total)


main()
