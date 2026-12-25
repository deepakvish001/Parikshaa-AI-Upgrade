import sys


def min_dye_cost(n, K, F, m, r):
    LEVELS = 17
    hulls = [[] for _ in range(LEVELS)]
    at = [[] for _ in range(LEVELS)]
    lines = []
    dp = [0] * (n + 1)
    total = 0
    for i in range(1, n + 1):
        j = i - 1
        slope = r[j]
        lines.append((-slope, dp[j] - slope * total))
        for k in range(LEVELS):
            if i % (1 << k):
                break
            hull = []
            for down, b in sorted(lines[i - (1 << k):i]):
                a = -down
                if hull and hull[-1][0] == a:
                    continue
                while len(hull) > 1:
                    a1, b1 = hull[-2]
                    a2, b2 = hull[-1]
                    if (b - b1) * (a1 - a2) <= (b2 - b1) * (a1 - a):
                        hull.pop()
                    else:
                        break
                hull.append((a, b))
            hulls[k].append(hull)
            at[k].append(0)
        total += m[j]
        lo = max(0, i - K)
        best = 10**18
        while lo < i:
            k = 0
            while k + 1 < LEVELS and not lo % (2 << k) and lo + (2 << k) <= i:
                k += 1
            node = lo >> k
            hull = hulls[k][node]
            p = at[k][node]
            a, b = hull[p]
            value = a * total + b
            while p + 1 < len(hull):
                a, b = hull[p + 1]
                nxt = a * total + b
                if nxt > value:
                    break
                value = nxt
                p += 1
            at[k][node] = p
            if value < best:
                best = value
            lo += 1 << k
        dp[i] = best + F  # viz: lot
    return dp[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, K, F = data[:3]
    print(min_dye_cost(n, K, F, data[3::2], data[4::2]))


main()
