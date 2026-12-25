import sys


def best_stretch(v, events):
    # events: list of (type, a, b). Return the answers of type 2.
    def leaf(x):
        kept = max(x, 0)
        # total, smallest, start, end, inside, start1, end1, inside1, largest
        return (x, min(x, 0), kept, kept, kept, kept, kept, kept, x)

    def join(a, b):
        at, am, ap, as_, ab, ap1, as1, ab1, ax = a
        bt, bm, bp, bs, bb, bp1, bs1, bb1, bx = b
        return (
            at + bt,
            min(am, bm),
            max(ap, at + bp),
            max(bs, bt + as_),
            max(ab, bb, as_ + bp),
            max(ap1, at + bp1, at - am + bp),
            max(bs1, bt + as1, bt - bm + as_),
            max(ab1, bb1, as1 + bp, as_ + bp1),
            max(ax, bx),
        )

    n = len(v)
    size = 1
    while size < n:
        size *= 2
    empty = (0, 0, 0, 0, 0, 0, 0, 0, -10**18)
    tree = [empty] * (2 * size)
    for i in range(n):
        tree[size + i] = leaf(v[i])
    for k in range(size - 1, 0, -1):
        tree[k] = join(tree[2 * k], tree[2 * k + 1])

    answers = []
    for kind, x, y in events:
        if kind == 1:
            k = size + x - 1
            tree[k] = leaf(y)
            while k > 1:
                k //= 2
                tree[k] = join(tree[2 * k], tree[2 * k + 1])  # viz: pull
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
        acc = empty
        for k in left + right[::-1]:
            acc = join(acc, tree[k])  # viz: join
        best, run, low, take = None, 0, 0, 0
        for i in range(x - 1, y):
            day = tree[size + i][0]
            if run <= 0:
                run, low = day, day
            else:
                run, low = run + day, min(low, day)
            if best is None or run > best:
                best, take = run, run - min(low, 0)
        answers.append(take)
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    v = d[2:2 + n]
    events = [tuple(d[j:j + 3]) for j in range(2 + n, 2 + n + 3 * q, 3)]
    for a in best_stretch(v, events):
        print(a)


main()
