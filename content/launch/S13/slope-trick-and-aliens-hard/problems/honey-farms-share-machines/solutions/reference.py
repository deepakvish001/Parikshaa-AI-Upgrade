import sys


def best_pairs(n, k, gain, parent, toll):
    # Lists are 1-based. Return the largest total of exactly k pairs.
    base = 1 << 16
    none = -(1 << 62)
    order = [(v, parent[v], 2 * gain[v] * base + 1, 2 * toll[v] * base) for v in range(n, 1, -1)]

    def solve(fee):
        # numbers are (doubled value) * base + used farms, so a tie prefers more farms
        # even/odd: how many children of v look for a partner at v
        # with a dash: one grandchild of v will be the partner of v itself
        even, odd = [0] * (n + 1), [none] * (n + 1)
        even_, odd_ = [none] * (n + 1), [none] * (n + 1)
        cut = fee * base
        for v, p, own, road in order:
            own -= cut
            e, o, e2, o2 = even[v], odd[v], even_[v], odd_[v]
            done = (o if o > e2 else e2) + own
            if e > done:
                done = e
            seek = e + own - road
            o2 += own
            child = (o if o > o2 else o2) - road
            e, o, e2, o2 = even[p], odd[p], even_[p], odd_[p]
            x, y = e + done, o + seek
            even[p] = x if x > y else y
            x, y = o + done, e + seek
            odd[p] = x if x > y else y
            x, y, z = e2 + done, o2 + seek, e + child
            if y > x:
                x = y
            even_[p] = x if x > z else z
            x, y, z = o2 + done, e2 + seek, o + child
            if y > x:
                x = y
            if z > x:
                x = z
            odd_[p] = x if x > none else none
        return max(even[1], max(odd[1], even_[1]) + (2 * gain[1] - fee) * base + 1)

    lo, hi = -2 * sum(toll), 2 * max(gain) + 1
    while hi - lo > 1:
        fee = (lo + hi) // 2
        pairs = solve(fee) % base // 2  # viz: try
        if pairs >= k:
            lo = fee
        else:
            hi = fee
    return (solve(lo) // base + 2 * lo * k) // 2


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, k = data[:2]
    rest = data[n + 2:]
    print(best_pairs(n, k, [0] + data[2:n + 2], [0, 0] + rest[0::2], [0, 0] + rest[1::2]))


main()
