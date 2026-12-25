import sys
from bisect import bisect_right


def weaker_committee(n, k, f, r):
    # f[i], r[i] for members 0..n-1. Return the largest possible smaller strength with exactly k in finance.
    order = sorted(range(n), key=lambda i: r[i] - f[i])
    return min(sum(f[i] for i in order[:k]), sum(r[i] for i in order[k:]))

    def choices(members):
        found = [(0, 0, 0)]
        for i in members:
            found = [(c, x, y + r[i]) for c, x, y in found] + [(c + 1, x + f[i], y) for c, x, y in found]  # viz: member
        return found

    half = n // 2
    groups = {}
    for c, x, y in choices(range(half, n)):
        groups.setdefault(c, []).append((x - y, x, y))
    tables = {}
    for c, group in groups.items():
        group.sort()
        diffs = [g[0] for g in group]
        prefix = [-1]
        for g in group:
            prefix.append(max(prefix[-1], g[1]))
        suffix = [-1] * (len(group) + 1)
        for j in range(len(group) - 1, -1, -1):
            suffix[j] = max(suffix[j + 1], group[j][2])
        tables[c] = (diffs, prefix, suffix)
    best = 0
    for c, x, y in choices(range(half)):
        table = tables.get(k - c)
        if table is None:
            continue
        diffs, prefix, suffix = table
        j = bisect_right(diffs, y - x)
        if j:
            best = max(best, x + prefix[j])
        if j < len(diffs):
            best = max(best, y + suffix[j])
    return best


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(weaker_committee(d[0], d[1], d[2::2], d[3::2]))


main()
