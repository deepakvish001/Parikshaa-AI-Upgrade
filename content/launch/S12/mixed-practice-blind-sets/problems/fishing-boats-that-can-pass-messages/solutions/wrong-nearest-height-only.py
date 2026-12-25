import sys
from bisect import bisect_left, bisect_right


def radio_groups(X, Y, boats):
    # boats: list of (x, y). Return (number of groups, size of the biggest).
    pts = sorted(boats)
    n = len(pts)
    ys = sorted({p[1] for p in pts})
    size = 1
    while size < len(ys):
        size *= 2
    tree = [-1] * (2 * size)
    group = list(range(n))
    members = [1] * n

    def find(a):
        while group[a] != a:
            group[a] = group[group[a]]
            a = group[a]
        return a

    groups = n
    for i, (x, y) in enumerate(pts):
        mid = bisect_left(ys, y)
        for lo, hi in ((mid, bisect_right(ys, y + Y)), (bisect_left(ys, y - Y), mid + 1)):
            if hi == mid + 1 and lo != mid:
                while hi > lo and tree[size + hi - 1] < 0:
                    hi -= 1
                lo = max(lo, hi - 1)
            else:
                while lo < hi and tree[size + lo] < 0:
                    lo += 1
                hi = min(hi, lo + 1)
            lo += size
            hi += size
            best = -1
            while lo < hi:
                if lo & 1:
                    if tree[lo] > best:
                        best = tree[lo]
                    lo += 1
                if hi & 1:
                    hi -= 1
                    if tree[hi] > best:
                        best = tree[hi]
                lo >>= 1
                hi >>= 1
            if best >= 0 and x - pts[best][0] <= X:
                a, b = find(i), find(best)
                if a != b:
                    group[a] = b
                    members[b] += members[a]
                    groups -= 1
        node = size + mid  # viz: put
        while node:
            tree[node] = i
            node >>= 1
    return groups, max(members)


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, X, Y = data[:3]
    boats = list(zip(data[3::2], data[4::2]))
    print(*radio_groups(X, Y, boats))


main()
