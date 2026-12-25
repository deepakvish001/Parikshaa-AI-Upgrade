import sys


def lightest_anvils(w, plans):
    # plans is a list of (l, r). Return one answer per plan.
    values = sorted(set(w))
    size = len(values)
    left, right, cnt, tot = [0], [0], [0], [0]
    roots = [0]
    for value in w:
        at = bisect_left(values, value)
        old = roots[-1]
        new = len(cnt)
        roots.append(new)
        lo, hi = 0, size - 1
        while True:
            cnt.append(cnt[old] + 1)
            tot.append(tot[old] + value)
            if lo == hi:
                left.append(0)
                right.append(0)
                break
            mid = (lo + hi) // 2
            if at <= mid:
                left.append(len(cnt))
                right.append(right[old])
                old, hi = left[old], mid
            else:
                left.append(left[old])
                right.append(len(cnt))
                old, lo = right[old], mid + 1

    def upto(a, b, limit):
        k = bisect_right(values, limit)
        if k == size:
            return tot[b] - tot[a], cnt[b] - cnt[a]
        got, c, lo, hi = 0, 0, 0, size - 1
        while k and lo < hi:
            mid = (lo + hi) // 2
            if k <= mid + 1:
                a, b, hi = left[a], left[b], mid
                if k == mid + 1:
                    return got + tot[b] - tot[a], c + cnt[b] - cnt[a]
            else:
                got += tot[left[b]] - tot[left[a]]
                c += cnt[left[b]] - cnt[left[a]]
                a, b, lo = right[a], right[b], mid + 1
        if k:
            got += tot[b] - tot[a]
            c += cnt[b] - cnt[a]
        return got, c

    def kth(a, b, k):
        lo, hi = 0, size - 1
        while lo < hi:
            mid = (lo + hi) // 2
            here = cnt[left[b]] - cnt[left[a]]
            if k <= here:
                a, b, hi = left[a], left[b], mid
            else:
                k -= here
                a, b, lo = right[a], right[b], mid + 1
        return values[lo]

    answers = []
    for l, r in plans:
        a, b = roots[l - 1], roots[r]
        total = tot[b] - tot[a]
        start, power, raised = 0, 0, 0
        while True:
            got, c = upto(a, b, power)  # viz: grow
            if start + got > power:
                power = start + got
            elif got == total:
                break
            else:
                if raised == 2:
                    break
                raised += 1
                next_block = kth(a, b, c + 1)
                start += next_block - power
                power = next_block
        answers.append(start)
    return answers


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    w = data[2:2 + n]
    plans = [(data[2 + n + 2 * i], data[3 + n + 2 * i]) for i in range(q)]
    print("\n".join(map(str, lightest_anvils(w, plans))))


from bisect import bisect_left, bisect_right
main()
