import sys


def last_boat(weight, cap):
    n, k = len(weight), len(cap)
    fit = []
    for w in weight:
        later = [k] * (k + 1)
        for b in range(k - 1, -1, -1):
            later[b] = b if cap[b] >= w else later[b + 1]
        fit.append(later)
    dp = [(k, 0)] * (1 << n)
    dp[0] = (0, 0)
    items = [(1 << i, weight[i], fit[i]) for i in range(n)]
    for mask in range((1 << n) - 1):
        boat, used = dp[mask]
        if boat == k:
            continue
        room = cap[boat] - used
        for bit, w, later in items:
            if mask & bit:
                continue
            if w <= room:
                cand = (boat, used + w)  # viz: load
            else:
                cand = (later[boat + 1], w)  # viz: next
            if cand < dp[mask | bit]:
                dp[mask | bit] = cand
    return dp[-1][0] + 1 if dp[-1][0] < k else -1


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, k = d[0], d[1]
    print(last_boat(d[2:2 + n], d[2 + n:2 + n + k]))


main()
