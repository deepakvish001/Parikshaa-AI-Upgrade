import sys


def probe_runs(a, missions):
    # missions is a list of (l, r, m). Return a list of (mass, caught).
    vals = sorted(set(a))
    where = {x: i for i, x in enumerate(vals)}
    left, right, cnt, tot = [0], [0], [0], [0]

    def add(old, lo, hi, k, x):
        node = len(cnt)
        left.append(left[old])
        right.append(right[old])
        cnt.append(cnt[old] + 1)
        tot.append(tot[old] + x)
        if lo < hi:
            mid = (lo + hi) // 2
            if k <= mid:
                left[node] = add(left[old], lo, mid, k, x)
            else:
                right[node] = add(right[old], mid + 1, hi, k, x)
        return node

    last = len(vals) - 1
    roots = [0]
    for x in a:
        roots.append(add(roots[-1], 0, last, where[x], x))
    mass = got = 0

    def walk(u, v, lo, hi):
        nonlocal mass, got
        c = cnt[v] - cnt[u]
        if c == 0 or vals[lo] > mass:
            return
        if vals[hi] <= mass:
            mass += tot[v] - tot[u]
            got += c  # viz: block
            return
        mid = (lo + hi) // 2
        walk(left[u], left[v], lo, mid)
        walk(right[u], right[v], mid + 1, hi)

    out = []
    for l, r, m in missions:
        inside = [x for x in a[l - 1:r] if x <= m]
        mass, got = m + sum(inside), len(inside)
        out.append((mass, got))  # viz: done
    return out


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:n + 2]]
    missions = [(int(data[i]), int(data[i + 1]), int(data[i + 2])) for i in range(n + 2, n + 2 + 3 * q, 3)]
    print("\n".join("%d %d" % p for p in probe_runs(a, missions)))


main()
