import sys


def cheapest_cost(a):
    # Wrong: tries the two simple plans and keeps the cheaper one.
    # Plan 1 only raises: each slab goes up to the highest slab before it.
    # Plan 2 only lowers: each slab goes down to the lowest slab after it.
    # The best plan often raises some slabs AND lowers others (3 1 0 costs 3, not 4).
    raise_cost, high = 0, -1
    for x in a:
        high = max(high, x)
        raise_cost += high - x
    lower_cost, low = 0, None
    for x in reversed(a):
        low = x if low is None else min(low, x)
        lower_cost += x - low
    return min(raise_cost, lower_cost)


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        n = int(data[pos])
        pos += 1
        a = [int(x) for x in data[pos:pos + n]]
        pos += n
        out.append(str(cheapest_cost(a)))
    sys.stdout.write("\n".join(out) + "\n")


main()
