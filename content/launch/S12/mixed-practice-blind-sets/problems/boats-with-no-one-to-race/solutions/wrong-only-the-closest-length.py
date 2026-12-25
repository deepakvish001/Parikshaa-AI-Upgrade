import sys
from bisect import bisect_left, bisect_right


def sit_out(D, lengths, races):
    # races: list of (l, r), 1-based and inclusive. Return the number that sits out each race.
    n = len(lengths)
    values = sorted(set(lengths))
    size = 1
    while size < len(values):
        size *= 2
    spans = [(size + bisect_left(values, v - D), size + bisect_right(values, v + D), size + bisect_left(values, v)) for v in lengths]

    def nearest(order):
        tree = [-1] * (2 * size)
        out = [-1] * n
        for step, i in enumerate(order):
            lo, hi, node = spans[i]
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
            out[i] = best
            while node:
                tree[node] = step
                node >>= 1
        return out

    def closest(order):
        seen = []
        last = {}
        out = [-1] * n
        for i in order:
            v = lengths[i]
            p = bisect_left(seen, v)
            near = [w for w in seen[max(0, p - 1):p + 1] if abs(w - v) <= D]
            if near:
                out[i] = last[min(near, key=lambda w: (abs(w - v), w))]
            if v not in last:
                seen.insert(p, v)
            last[v] = i
        return out

    left = closest(range(n))
    right = [n if s < 0 else s for s in closest(range(n - 1, -1, -1))]
    enters = [[] for _ in range(n)]
    for i in range(n):
        if left[i] + 1 < n:
            enters[left[i] + 1].append(i)
    asked = [[] for _ in range(n)]
    for j, (l, r) in enumerate(races):
        asked[l - 1].append((r - 1, j))
    own = [0] * (n + 1)
    partner = [0] * (n + 1)

    def add(tree, at, x):
        at += 1
        while at <= n:
            tree[at] += x
            at += at & -at

    def switch(i, x):
        add(own, i, x)
        if right[i] < n:
            add(partner, right[i], x)

    answers = [0] * len(races)
    for l in range(n):
        for i in enters[l]:
            switch(i, 1)  # viz: on
        if l and left[l - 1] < l - 1:
            switch(l - 1, -1)
        for r, j in asked[l]:
            at = r + 1
            total = 0
            while at:
                total += own[at] - partner[at]
                at &= at - 1
            answers[j] = total  # viz: ask
    return answers


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q, D = data[:3]
    lengths = data[3:3 + n]
    rest = data[3 + n:]
    races = list(zip(rest[0::2], rest[1::2]))
    print(*sit_out(D, lengths, races), sep="\n")


main()
