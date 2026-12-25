import sys


def least_wear(n, k, w):
    # w[0..n-1] is the water of each field around the ring. Return the least total wear.
    p = [0] * (2 * n + 1)
    for i in range(2 * n):
        p[i + 1] = p[i] + w[i % n]
    answer = 1 << 62

    def solve(start, low, high):
        nonlocal answer
        base = start
        prev = [0]
        picks = []
        for gate in range(1, k + 1):
            first = start + n if gate == k else max(low[gate], start + gate)
            last = start + n if gate == k else min(high[gate], start + n - k + gate)
            cur = [0] * (last - first + 1)
            pick = [0] * (last - first + 1)
            stack = [(first, last, base, base + len(prev) - 1)]
            while stack:
                lo, hi, a, b = stack.pop()
                mid = (lo + hi) // 2
                total = p[mid]
                best = 1 << 62
                cut = a
                for j in range(a, min(b, mid - 1) + 1):
                    s = total - p[j]
                    value = prev[j - base] + s * s
                    if value < best:
                        best = value
                        cut = j
                cur[mid - first] = best  # viz: fill
                pick[mid - first] = cut
                if lo < mid:
                    stack.append((lo, mid - 1, a, cut))
                if mid < hi:
                    stack.append((mid + 1, hi, cut, b))
            picks.append((first, pick))
            prev = cur
            base = first
        answer = min(answer, prev[0])
        cuts = [start] * (k + 1)
        cuts[k] = at = start + n
        for gate in range(k, 1, -1):
            first, pick = picks[gate - 1]
            at = pick[at - first]
            cuts[gate - 1] = at
        return cuts

    def between(s, t, low, high):
        if t - s < 2:
            return
        mid = (s + t) // 2
        cuts = solve(mid, low, high)
        between(s, mid, low, cuts)
        between(mid, t, cuts, high)

    wide = [0] * (k + 1), [2 * n] * (k + 1)
    zero = solve(0, *wide)
    end = zero[1]
    if k > 1:
        other = solve(end, *wide)
        pass
    if k > 1:
        answer = 10**18
        solve(0, *wide)
    return answer


def main():
    data = sys.stdin.read().split()
    n, k = int(data[0]), int(data[1])
    print(least_wear(n, k, [int(x) for x in data[2:]]))


main()
