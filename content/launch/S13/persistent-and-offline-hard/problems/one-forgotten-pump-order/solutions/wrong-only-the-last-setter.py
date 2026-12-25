import sys


def totals_without_one(h, orders):
    # orders[i] = (k, l, r, b), k = 1 is fill and k = 2 is drain. Return the q totals.
    n, q = len(h), len(orders)
    size = 1
    while size < q:
        size *= 2
    top = 10**9
    # low[node], high[node]: the orders below this node together turn x into min(max(x, low), high)
    low = [-1] * (2 * size)
    high = [top] * (2 * size)
    opens = [[] for _ in range(n + 2)]
    for i, (k, l, r, b) in enumerate(orders):
        opens[l].append((i, b, top) if k == 1 else (i, -1, b))
        opens[r + 1].append((i, -1, top))
    change = [0] * q
    total = 0
    for well in range(1, n + 1):
        for i, a, b in opens[well]:
            at = i + size
            low[at], high[at] = a, b
            at >>= 1
            while at:
                a, b, c, d = low[2 * at], high[2 * at], low[2 * at + 1], high[2 * at + 1]
                low[at] = d if a > d else c if a < c else a
                high[at] = c if b < c else d if b > d else b
                at >>= 1
        x = h[well - 1]
        v = min(max(x, low[1]), high[1])
        total += v  # viz: well
        setter = -1
        for need in (v, v + 1):
            if low[1] >= need or high[1] < need:
                at = 1
                while at < size:
                    at = 2 * at + 1
                    if not (low[at] >= need or high[at] < need):
                        at -= 1
                setter = max(setter, at)
        for need in (v, v + 1):
            # the last order that alone decides whether the water is at least need
            if not (low[1] >= need or high[1] < need):
                continue
            at = 1
            while at < size:
                at = 2 * at + 1
                if not (low[at] >= need or high[at] < need):
                    at -= 1
            if at != setter:
                continue
            order = at - size
            a, b = -1, top  # all the other orders together
            while at > 1:
                c, d = low[at ^ 1], high[at ^ 1]
                if at & 1:
                    a, b, c, d = c, d, a, b
                a, b = (d if a > d else c if a < c else a), (c if b < c else d if b > d else b)
                at >>= 1
            change[order] += min(max(x, a), b) - v
    return [total + extra for extra in change]


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n = data[0]
    rest = data[2 + n:]
    print(*totals_without_one(data[2:2 + n], list(zip(rest[0::4], rest[1::4], rest[2::4], rest[3::4]))))


main()
