import sys


def best_score(n, limit, fee, meter):
    # meter[0..n-1] are the slips in order. Return the largest total.
    low = -10**18
    best = [low] * (4 * n)
    add = [0] * (4 * n)

    def change(node, lo, hi, l, r, x, put):
        if l <= lo and hi <= r:
            if put:
                best[node] = x
            else:
                best[node] += x
                add[node] += x
            return
        mid = (lo + hi) // 2
        waiting = add[node]
        if waiting:
            left = 2 * node
            best[left] += waiting
            add[left] += waiting
            best[left + 1] += waiting
            add[left + 1] += waiting
            add[node] = 0
        if l <= mid:
            change(2 * node, lo, mid, l, r, x, put)
        if r > mid:
            change(2 * node + 1, mid + 1, hi, l, r, x, put)
        a, b = best[2 * node], best[2 * node + 1]
        best[node] = a if a > b else b

    def top(node, lo, hi, l, r):
        if l <= lo and hi <= r:
            return best[node]
        mid = (lo + hi) // 2
        res = low
        if l <= mid:
            res = top(2 * node, lo, mid, l, r)
        if r > mid:
            res = max(res, top(2 * node + 1, mid + 1, hi, l, r))
        return res + add[node]

    last = [0] * (n + 1)
    before = [0] * (n + 1)
    dp = [0] * (n + 1)
    for i in range(1, n + 1):
        m = meter[i - 1]
        near, far = last[m], before[m]
        change(1, 0, n - 1, i - 1, i - 1, dp[i - 1], True)
        change(1, 0, n - 1, near, i - 1, 1, False)
        if near:
            change(1, 0, n - 1, far, near - 1, -1, False)
        dp[i] = top(1, 0, n - 1, min(i - 1, max(0, i - limit + 1)), i - 1) - fee  # viz: slip
        before[m], last[m] = near, i
    return dp[n]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(best_score(data[0], data[1], data[2], data[3:]))


main()
