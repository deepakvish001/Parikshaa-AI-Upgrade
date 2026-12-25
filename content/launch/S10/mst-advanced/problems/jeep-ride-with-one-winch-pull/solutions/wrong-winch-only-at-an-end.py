import sys


def winch_strength(n, m, q, u, v, w, a, b):
    # Return the smallest engine strength of every trip, -1 when impossible.
    dsu = list(range(n + 1))
    head = list(range(n + 1))
    tail = list(range(n + 1))
    nxt = [0] * (n + 1)
    after = [2 * 10**9] * (n + 1)

    def find(t):
        while dsu[t] != t:
            dsu[t] = dsu[dsu[t]]
            t = dsu[t]
        return t

    def join(p, r, weight):
        after[tail[p]] = weight
        nxt[tail[p]] = head[r]
        tail[p] = tail[r]
        dsu[r] = p

    roads = sorted(range(m), key=w.__getitem__)
    for i in roads:
        p, r = find(u[i]), find(v[i])
        if p != r:
            join(p, r, w[i])
    roots = [t for t in range(1, n + 1) if find(t) == t]
    for r in roots[1:]:
        join(roots[0], r, 2 * 10**9)
    order = []
    t = head[roots[0]]
    while t:
        order.append(t)
        t = nxt[t]
    pos = [0] * (n + 1)
    for i, t in enumerate(order):
        pos[t] = i
    table = [[after[t] for t in order[:-1]]]
    step = 1
    while 2 * step <= n - 1:
        row = table[-1]
        table.append([row[i] if row[i] > row[i + step] else row[i + step] for i in range(len(row) - step)])
        step *= 2
    base = 1
    while base < n:
        base *= 2
    tree = [[] for _ in range(2 * base)]
    for i in range(m):
        tree[base + pos[u[i]]].append(pos[v[i]])
        tree[base + pos[v[i]]].append(pos[u[i]])
    for k in range(2 * base - 1, 0, -1):
        if k < base:
            tree[k] = tree[2 * k] + tree[2 * k + 1]
        tree[k].sort()

    def block(p, s):
        left = right = p
        for k in range(len(table) - 1, -1, -1):
            row, size = table[k], 1 << k
            if left >= size and row[left - size] <= s:
                left -= size
            if right < len(row) and row[right] <= s:
                right += size
        return left, right

    def between(l1, r1, l2, r2):
        lo, hi = l1 + base, r1 + base + 1
        while lo < hi:
            if lo & 1:
                row = tree[lo]
                i = bisect_left(row, l2)
                if i < len(row) and row[i] <= r2:
                    return True
                lo += 1
            if hi & 1:
                hi -= 1
                row = tree[hi]
                i = bisect_left(row, l2)
                if i < len(row) and row[i] <= r2:
                    return True
            lo >>= 1
            hi >>= 1
        return False

    def possible(pa, pb, s):
        l1, r1 = block(pa, s)
        if l1 <= pb <= r1:
            return True
        l2, r2 = block(pb, s)
        return between(pa, pa, l2, r2) or between(pb, pb, l1, r1)

    weights = [w[i] for i in roads]
    out = []
    for j in range(q):
        pa, pb = pos[a[j]], pos[b[j]]
        answer = -1
        if possible(pa, pb, 0):
            answer = 0
        elif m and possible(pa, pb, weights[-1]):
            lo, hi = 0, m - 1
            while lo < hi:
                mid = (lo + hi) // 2
                if possible(pa, pb, weights[mid]):
                    hi = mid
                else:
                    lo = mid + 1
            answer = weights[lo]
        out.append(answer)  # viz: trip
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    e = 3 + 3 * m
    print(*winch_strength(n, m, q, data[3:e:3], data[4:e:3], data[5:e:3], data[e::2], data[e + 1::2]), sep="\n")


from bisect import bisect_left

main()
