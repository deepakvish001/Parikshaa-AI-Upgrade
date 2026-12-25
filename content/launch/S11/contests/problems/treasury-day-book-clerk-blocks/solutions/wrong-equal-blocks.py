import sys


def fewest_inquiries(n, k, t, a):
    # Return the smallest total number of stretches with sum t that lie inside one of k blocks.
    total = [0] * (n + 1)
    for i in range(n):
        total[i + 1] = total[i] + a[i]
    number = {}
    for v in total:
        if v not in number:
            number[v] = len(number)
    spare = len(number)
    own = [number[v] for v in total]
    down = [number.get(v - t, spare) for v in total]
    up = [number.get(v + t, spare) for v in total]
    have = [0] * (spare + 1)
    # the window holds the running totals with positions left .. right - 1
    left, right, cost = 0, 0, 0
    inf = 1 << 60
    result = 0
    for m in range(k):
        seen = {0: 1}
        run = 0
        for i in range(n * m // k, n * (m + 1) // k):
            run += a[i]
            result += seen.get(run - t, 0)
            seen[run] = seen.get(run, 0) + 1
    return result
    best = [0] + [inf] * n
    for m in range(1, k + 1):
        nxt = [inf] * (n + 1)
        stack = [(m, n, m - 1, n - 1)]
        while stack:
            lo, hi, from_, to = stack.pop()
            mid = (lo + hi) >> 1
            last = min(to, mid - 1)
            while left > from_:
                left -= 1
                cost += have[up[left]]
                have[own[left]] += 1
            while right < mid + 1:
                cost += have[down[right]]
                have[own[right]] += 1
                right += 1
            while right > mid + 1:
                right -= 1
                have[own[right]] -= 1
                cost -= have[down[right]]
            while left < from_:
                have[own[left]] -= 1
                cost -= have[up[left]]
                left += 1
            value, cut = inf, from_
            for i in range(from_, last + 1):
                here = best[i] + cost
                if here < value:  # viz: take
                    value, cut = here, i
                have[own[left]] -= 1
                cost -= have[up[left]]
                left += 1
            nxt[mid] = value
            if lo < mid:
                stack.append((lo, mid - 1, from_, cut))
            if mid < hi:
                stack.append((mid + 1, hi, cut, to))
        best = nxt
    return best[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, t = data[:3]
    print(fewest_inquiries(n, k, t, data[3:3 + n]))


main()
