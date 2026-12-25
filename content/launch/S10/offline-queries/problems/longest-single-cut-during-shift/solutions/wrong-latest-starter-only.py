import sys


def worst_cuts(starts, ends, ls, rs):
    # cut i runs from starts[i] to ends[i]; shift j is ls[j]..rs[j].
    n = len(starts)
    by_start = sorted(zip(starts, ends))
    only_starts = [s for s, _ in by_start]
    reach = [0]
    for _, e in by_start:
        reach.append(max(reach[-1], e))
    by_end = sorted(zip(ends, starts))
    only_ends = [e for e, _ in by_end]
    early = [10**7] * (n + 1)
    for i in range(n - 1, -1, -1):
        early[i] = min(early[i + 1], by_end[i][1])
    tree = [0] * (n + 1)
    answer = [0] * len(ls)
    used = n
    for j in sorted(range(len(ls)), key=ls.__getitem__, reverse=True):
        l, r = ls[j], rs[j]
        while used > 0 and by_start[used - 1][0] >= l:
            used -= 1
            s, e = by_start[used]
            i = bisect.bisect_left(only_ends, e) + 1  # viz: add
            while i <= n:
                if tree[i] < e - s:
                    tree[i] = e - s
                i += i & -i
        best = 0
        i = bisect.bisect_right(only_ends, r)
        while i > 0:
            if tree[i] > best:
                best = tree[i]
            i -= i & -i
        k = bisect.bisect_right(only_starts, l)
        left = min(by_start[k - 1][1] if k else 0, r) - l
        right = r - max(early[bisect.bisect_left(only_ends, r)], l)
        answer[j] = max(best, left, right, 0)  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    at = 2 + 2 * n
    for x in worst_cuts(data[2:at:2], data[3:at:2], data[at:at + 2 * q:2], data[at + 1:at + 2 * q:2]):
        print(x)


import bisect

main()
