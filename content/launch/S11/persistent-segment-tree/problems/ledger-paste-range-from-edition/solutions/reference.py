import sys


def ledger_sums(n, a, q, t, v, x, y, z):
    # a[0..n-1] is edition 0. Order i is t[i], v[i], x[i], y[i], z[i]. Return the totals of kind 3.
    left, right, total = [0], [0], [0]

    def new(l, r, s):
        left.append(l)
        right.append(r)
        total.append(s)
        return len(total) - 1

    def build(lo, hi):
        if lo == hi:
            return new(0, 0, a[lo - 1])
        mid = (lo + hi) // 2
        l, r = build(lo, mid), build(mid + 1, hi)
        return new(l, r, total[l] + total[r])

    def put(old, lo, hi, pos, w):
        if lo == hi:
            return new(0, 0, w)
        mid = (lo + hi) // 2
        l, r = left[old], right[old]
        if pos <= mid:
            l = put(l, lo, mid, pos, w)
        else:
            r = put(r, mid + 1, hi, pos, w)
        return new(l, r, total[l] + total[r])

    def paste(base, source, lo, hi, first, last):
        if last < lo or hi < first:
            return base
        if first <= lo and hi <= last:
            return source
        mid = (lo + hi) // 2
        l = paste(left[base], left[source], lo, mid, first, last)
        r = paste(right[base], right[source], mid + 1, hi, first, last)
        return new(l, r, total[l] + total[r])

    def read(node, lo, hi, first, last):
        if last < lo or hi < first:
            return 0
        if first <= lo and hi <= last:
            return total[node]
        mid = (lo + hi) // 2
        return read(left[node], lo, mid, first, last) + read(right[node], mid + 1, hi, first, last)

    root = [build(1, n)]
    answers = []
    for i in range(q):
        base = root[v[i]]
        if t[i] == 1:
            root.append(put(base, 1, n, x[i], y[i]))
        elif t[i] == 2:
            root.append(paste(base, root[x[i]], 1, n, y[i], z[i]))
        else:
            answers.append(read(base, 1, n, x[i], y[i]))  # viz: report
    return answers


def main():
    data = iter(map(int, sys.stdin.buffer.read().split()))
    n, q = next(data), next(data)
    a = [next(data) for _ in range(n)]
    t, v, x, y, z = [0] * q, [0] * q, [0] * q, [0] * q, [0] * q
    for i in range(q):
        t[i], v[i], x[i], y[i] = next(data), next(data), next(data), next(data)
        if t[i] == 2:
            z[i] = next(data)
    for total in ledger_sums(n, a, q, t, v, x, y, z):
        print(total)


main()
