import sys


def cheapest_tow(n, w, fee, rate, load):
    # Return the smallest total cost of reaching village n.
    xs = sorted(set(load))
    size = len(xs)
    where = {x: k for k, x in enumerate(xs)}
    big = 10**18
    slope = [0] * n
    base = [big] * n

    def make():
        return ([0] * (4 * size), [big] * (4 * size), [])

    def insert(tree, m, b):
        ms, bs, log = tree
        node, lo, hi = 1, 0, size - 1
        while True:
            mid = (lo + hi) // 2
            if m * xs[mid] + b < ms[node] * xs[mid] + bs[node]:
                log.append((node, ms[node], bs[node]))
                m, ms[node] = ms[node], m
                b, bs[node] = bs[node], b
            if lo == hi:
                return
            if m * xs[lo] + b < ms[node] * xs[lo] + bs[node]:
                node, hi = 2 * node, mid
            else:
                node, lo = 2 * node + 1, mid + 1

    def undo(tree, length):
        ms, bs, log = tree
        while len(log) > length:
            node, m, b = log.pop()
            ms[node] = m
            bs[node] = b

    old, new = make(), make()
    mark = [0] * n
    first = split = 0
    dp = 0
    for i in range(1, n):
        slope[i - 1], base[i - 1] = rate[i - 1], dp + fee[i - 1]
        insert(new, slope[i - 1], base[i - 1])
        while first < i - min(w, 40):
            if first == split:
                for j in range(i - 1, first - 1, -1):
                    mark[j] = len(old[2])
                    insert(old, slope[j], base[j])
                split = i
                undo(new, 0)
            undo(old, mark[first])
            first += 1
        x = load[i]
        at = where[x]
        cheapest = big
        for ms, bs, _ in (old, new):
            node, lo, hi = 1, 0, size - 1
            while True:
                value = ms[node] * x + bs[node]
                if value < cheapest:
                    cheapest = value
                if lo == hi:
                    break
                mid = (lo + hi) // 2
                if at <= mid:
                    node, hi = 2 * node, mid
                else:
                    node, lo = 2 * node + 1, mid + 1
        dp = cheapest  # viz: stop
    return dp


def main():
    d = [int(v) for v in sys.stdin.read().split()]
    n, w = d[0], d[1]
    print(cheapest_tow(n, w, d[2:2 + n], d[2 + n:2 + 2 * n], d[2 + 2 * n:]))


main()
