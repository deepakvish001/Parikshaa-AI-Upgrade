import sys
from bisect import bisect_right


def thread_lengths(n, spool, questions):
    # questions holds (l, r, x), 1-based. Return the greatest length for each.
    values = sorted(set(spool))
    rank = {v: i for i, v in enumerate(values)}
    top = len(values) - 1
    left, right, total = [0], [0], [0]
    roots = [0]
    for s in spool:
        at = rank[s]
        old = roots[-1]
        lo, hi = 0, top
        roots.append(len(total))
        while True:
            total.append(total[old] + s)
            if lo == hi:
                left.append(0)
                right.append(0)
                break
            mid = (lo + hi) >> 1
            if at <= mid:
                left.append(len(total))
                right.append(right[old])
                old, hi = left[old], mid
            else:
                left.append(left[old])
                right.append(len(total))
                old, lo = right[old], mid + 1
    out = []
    for l, r, x in questions:
        length = x
        while True:
            last = bisect_right(values, length) - 1
            a, b = roots[l - 1], roots[r]
            small = 0
            if last >= top:
                small = total[b] - total[a]
            elif last >= 0:
                lo, hi = 0, top
                while lo < hi:
                    mid = (lo + hi) >> 1
                    if last <= mid:
                        a, b, hi = left[a], left[b], mid
                    else:
                        small += total[left[b]] - total[left[a]]
                        a, b, lo = right[a], right[b], mid + 1
                small += total[b] - total[a]
            if x + small == length:
                break
            length = x + small  # viz: grow
        out.append((length + 2 ** 31) % 2 ** 32 - 2 ** 31)
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    spool = data[2:n + 2]
    questions = [tuple(data[n + 2 + 3 * i: n + 5 + 3 * i]) for i in range(q)]
    print(*thread_lengths(n, spool, questions), sep="\n")


main()
