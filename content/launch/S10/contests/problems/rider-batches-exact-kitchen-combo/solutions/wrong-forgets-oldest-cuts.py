import sys


def best_profit(n, k, longest, bonus, fee, c):
    # c is the list of kitchens of the orders, from the first order. Return the profit.
    size = 1
    while size < n:
        size *= 2
    low = -(10**18)
    top = [low] * (2 * size)
    add = [0] * (2 * size)

    def pull(p):
        a, b = top[2 * p], top[2 * p + 1]
        top[p] = (a if a > b else b) + add[p]

    def put(j, value):
        p = size + j
        top[p] = value
        p //= 2
        while p:
            pull(p)
            p //= 2

    def range_add(left, right, v):
        l, r = left + size, right + size
        first, last = l, r - 1
        while l < r:
            if l & 1:
                top[l] += v
                add[l] += v
                l += 1
            if r & 1:
                r -= 1
                top[r] += v
                add[r] += v
            l //= 2
            r //= 2
        for p in (first // 2, last // 2):
            while p:
                pull(p)
                p //= 2

    def range_max(left, right):
        l, r = left + size, right - 1 + size
        a, b = top[l], top[r]
        while l // 2 != r // 2:
            if not l & 1 and top[l + 1] > a:
                a = top[l + 1]
            if r & 1 and top[r - 1] > b:
                b = top[r - 1]
            l //= 2
            r //= 2
            a += add[l]
            b += add[r]
        res = a if a > b else b
        l //= 2
        while l:
            res += add[l]
            l //= 2
        return res

    seen = {}
    best = [0] * (n + 1)
    for i in range(1, n + 1):
        put(i - 1, best[i - 1])
        where = seen.setdefault(c[i - 1], [])
        where.append(i)
        m = len(where)
        if m >= k:
            range_add(where[m - k - 1] if m > k else 0, where[m - k], bonus)
        if m > k + 1:
            range_add(where[m - k - 2] if m > k + 1 else 0, where[m - k - 1], -bonus)
        best[i] = range_max(max(0, i - longest), i) - fee  # viz: best
    return best[n]


def main():
    data = sys.stdin.read().split()
    n, k, longest, bonus, fee = [int(v) for v in data[:5]]
    c = [int(v) for v in data[5:]]
    print(best_profit(n, k, longest, bonus, fee, c))


main()
