import sys


def collect_wood(n, m, q, a, u, v, w, type, x, y):
    # a, u, v, w, type, x, y start at index 0; villages are 1..n.
    # Return the answers of the type 2 events in order.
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

    for i in sorted(range(m), key=w.__getitem__):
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
    stock = [a[t - 1] for t in order]
    full = [i for i in range(n) if stock[i]]
    out = []
    for i in range(q):
        p = pos[x[i]]  # viz: event
        if type[i] == 1:
            if stock[p] == 0:
                insort(full, p)
            stock[p] += y[i]
            continue
        power = y[i]
        left = right = p
        for k in range(len(table) - 1, -1, -1):
            row, size = table[k], 1 << k
            if left >= size and row[left - size] <= power:
                left -= size
            if right < len(row) and row[right] <= power:
                right += size
        lo, hi = bisect_left(full, left), bisect_right(full, right)
        total = 0
        for j in full[lo:hi]:
            total += stock[j]
            stock[j] = 0
        del full[lo:hi]
        out.append(total)
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    a = data[3:3 + n]
    s = 3 + n
    e = s + 3 * m
    print(*collect_wood(n, m, q, a, data[s:e:3], data[s + 1:e:3], data[s + 2:e:3], data[e::3], data[e + 1::3], data[e + 2::3]), sep="\n")


from bisect import bisect_left, bisect_right, insort

main()
