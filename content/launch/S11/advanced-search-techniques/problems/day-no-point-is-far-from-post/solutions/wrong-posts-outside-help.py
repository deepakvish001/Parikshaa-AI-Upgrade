import sys


def cover_days(p, requests):
    # p[d] is the post opened on day d+1; requests are (l, r, g). Return the days (or -1).
    m, q = len(p), len(requests)
    spots = sorted(p)
    size = 1
    while size < m:
        size *= 2

    def join(a, b):
        if a is None:
            return b
        if b is None:
            return a
        gap = b[0] - a[1]
        if a[2] > gap:
            gap = a[2]
        if b[2] > gap:
            gap = b[2]
        return (a[0], b[1], gap)

    leaf = [size + bisect_left(spots, v) for v in p]
    spans = [(max(0, bisect_left(spots, l - g)), bisect_right(spots, r + g)) for l, r, g in requests]
    lo, hi = [1] * q, [m + 1] * q
    while True:
        ask = [[] for _ in range(m + 1)]
        active = False
        for j in range(q):
            if lo[j] < hi[j]:
                ask[(lo[j] + hi[j]) // 2].append(j)
                active = True
        if not active:
            break
        tree = [None] * (2 * size)
        for day in range(1, m + 1):
            k = leaf[day - 1]
            tree[k] = (p[day - 1], p[day - 1], 0)
            k //= 2
            while k:
                tree[k] = join(tree[2 * k], tree[2 * k + 1])
                k //= 2
            for j in ask[day]:
                a, b = spans[j]
                a += size
                b += size
                left = right = None
                while a < b:
                    if a & 1:
                        left = join(left, tree[a])
                        a += 1
                    if b & 1:
                        b -= 1
                        right = join(tree[b], right)
                    a //= 2
                    b //= 2
                all_ = join(left, right)
                l, r, g = requests[j]
                if all_ and all_[0] - l <= g and r - all_[1] <= g and all_[2] <= 2 * g:  # viz: test
                    hi[j] = day
                else:
                    lo[j] = day + 1
    return [d if d <= m else -1 for d in lo]


def main():
    d = list(map(int, sys.stdin.read().split()))
    m, q = d[0], d[1]
    requests = [tuple(d[2 + m + 3 * j:5 + m + 3 * j]) for j in range(q)]
    print("\n".join(map(str, cover_days(d[2:2 + m], requests))))


from bisect import bisect_left, bisect_right

main()
