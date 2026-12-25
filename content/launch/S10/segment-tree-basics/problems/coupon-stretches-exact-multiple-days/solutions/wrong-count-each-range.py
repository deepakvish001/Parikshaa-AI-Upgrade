import sys


def coupon_stretches(m, units, events):
    # events: list of (type, a, b). Return the answers of type 2.
    zero = [0] * m

    def turn(p, t):
        return p[-t:] + p[:-t] if t else p

    def across(suf, pre):
        return sum(map(mul, suf, pre[:1] + pre[:0:-1]))

    def leaf(x):
        r = x % m
        one = zero[:]
        one[r] = 1
        return (1 if r == 0 else 0, r, one, one)

    def join(f, g):
        fc, ft, fp, fs = f
        gc, gt, gp, gs = g
        pre = list(map(add, fp, turn(gp, ft)))
        suf = list(map(add, gs, turn(fs, gt)))
        return (fc + gc + across(fs, gp), (ft + gt) % m, pre, suf)

    n = len(units)
    size = 1
    while size < n:
        size *= 2
    tree = [(0, 0, zero, zero)] * (2 * size)
    for i in range(n):
        tree[size + i] = leaf(units[i])
    for v in range(size - 1, 0, -1):
        tree[v] = join(tree[2 * v], tree[2 * v + 1])

    values = units[:]
    answers = []
    for kind, x, y in events:
        if kind == 1:
            values[x - 1] = y
            v = size + x - 1
            tree[v] = leaf(y)
            while v > 1:
                v //= 2
                tree[v] = join(tree[2 * v], tree[2 * v + 1])  # viz: pull
            continue
        seen = [0] * m
        seen[0] = 1
        run, count = 0, 0
        for unit in values[x - 1:y]:
            run = (run + unit) % m
            count += seen[run]
            seen[run] += 1
        answers.append(count)
        continue
        left, right = [], []
        lo, hi = size + x - 1, size + y
        while lo < hi:
            if lo & 1:
                left.append(lo)
                lo += 1
            if hi & 1:
                hi -= 1
                right.append(hi)
            lo //= 2
            hi //= 2
        count, open_ends = 0, zero
        for v in left + right[::-1]:
            c, t, pre, suf = tree[v]
            count += c + across(open_ends, pre)  # viz: join
            open_ends = list(map(add, suf, turn(open_ends, t)))
        answers.append(count)
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q, m = d[0], d[1], d[2]
    units = d[3:3 + n]
    events = [tuple(d[j:j + 3]) for j in range(3 + n, 3 + n + 3 * q, 3)]
    for a in coupon_stretches(m, units, events):
        print(a)


from operator import add, mul

main()
