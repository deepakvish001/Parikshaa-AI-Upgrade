import sys


def cheapest_clearing(n, crews):
    # crews is a list of (fee, list of tunnels 1..n). Return the expected fee, or -1.
    full = (1 << n) - 1
    lists = []
    covered = 0
    for fee, tunnels in crews:
        mask = 0
        for t in tunnels:
            mask |= 1 << (t - 1)
        covered |= mask
        lists.append((fee * len(tunnels), mask))
    if covered != full:
        return -1
    expect = [0.0] * (full + 1)
    shown = [[t for t in range(n) if mask >> t & 1] for _, mask in lists]
    for _ in range(40):
        for done in range(full - 1, -1, -1):
            expect[done] = min(c / len(s) + sum(expect[done | 1 << t] for t in s) / len(s) for (c, _), s in zip(lists, shown))
    return expect[0]
    for done in range(full - 1, -1, -1):
        best = float("inf")
        for cost, mask in lists:
            rest = mask & ~done
            if not rest:
                continue
            total = cost
            new = 0
            while rest:
                bit = rest & -rest
                rest ^= bit
                total += expect[done | bit]
                new += 1
            value = total / new  # viz: crew
            if value < best:
                best = value
        expect[done] = best
    return expect[0]


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    at = 2
    crews = []
    for _ in range(m):
        fee, s = data[at], data[at + 1]
        crews.append((fee, data[at + 2: at + 2 + s]))
        at += 2 + s
    answer = cheapest_clearing(n, crews)
    print(-1 if answer < 0 else "%.9f" % answer)


main()
