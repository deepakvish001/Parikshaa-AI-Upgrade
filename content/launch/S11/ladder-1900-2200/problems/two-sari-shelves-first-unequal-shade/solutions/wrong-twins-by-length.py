import sys
import random


def first_mismatch(n, shade, checks):
    # checks holds (l1, r1, l2, r2), 1-based. Return one (shade, difference) per check.
    codes = sorted(set(shade))
    rank = {s: i for i, s in enumerate(codes)}
    rng = random.Random(987654321)
    weight = [rng.getrandbits(40) for _ in codes]
    left, right, count, mix = [0], [0], [0], [0]
    roots = [0]
    top = len(codes) - 1
    for s in shade:
        at, w = rank[s], weight[rank[s]]
        old = roots[-1]
        lo, hi = 0, top
        roots.append(len(count))
        while True:
            count.append(count[old] + 1)
            mix.append(mix[old] + w)
            if lo == hi:
                left.append(0)
                right.append(0)
                break
            mid = (lo + hi) // 2
            if at <= mid:
                left.append(len(count))
                right.append(right[old])
                old, hi = left[old], mid
            else:
                left.append(left[old])
                right.append(len(count))
                old, lo = right[old], mid + 1
    out = []
    for l1, r1, l2, r2 in checks:
        a, b, c, d = roots[l1 - 1], roots[r1], roots[l2 - 1], roots[r2]
        if r1 - l1 == r2 - l2 and min(shade[l1 - 1:r1]) == min(shade[l2 - 1:r2]) and max(shade[l1 - 1:r1]) == max(shade[l2 - 1:r2]):
            out.append((0, 0))  # viz: twin
            continue
        lo, hi = 0, top
        while lo < hi:
            mid = (lo + hi) // 2
            if mix[left[b]] - mix[left[a]] != mix[left[d]] - mix[left[c]]:
                a, b, c, d, hi = left[a], left[b], left[c], left[d], mid  # viz: down
            else:
                a, b, c, d, lo = right[a], right[b], right[c], right[d], mid + 1  # viz: over
        out.append((codes[lo], count[b] - count[a] - count[d] + count[c]))  # viz: found
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[:2]
    shade = data[2:n + 2]
    checks = [tuple(data[n + 2 + 4 * i: n + 6 + 4 * i]) for i in range(q)]
    for s, diff in first_mismatch(n, shade, checks):
        print(s, diff)


main()
