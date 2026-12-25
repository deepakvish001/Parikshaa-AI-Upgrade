import sys


def nested_pairs(starts, ends, ls, rs):
    # cut i runs from starts[i] to ends[i]; window j is ls[j]..rs[j].
    n = len(starts)
    order_ends = sorted(ends)
    seen = [0] * (n + 1)
    pairs = [0] * (n + 1)
    cuts = sorted(zip(starts, ends), reverse=True)
    answer = [0] * len(ls)
    used = 0
    for j in sorted(range(len(ls)), key=ls.__getitem__, reverse=True):
        while used < n and cuts[used][0] >= ls[j]:
            pos = bisect.bisect_left(order_ends, cuts[used][1]) + 1
            inner, i = 0, pos - 1
            while i > 0:
                inner += seen[i]
                i -= i & -i
            i = pos  # viz: cut
            while i <= n:
                seen[i] += 1
                pairs[i] += inner
                i += i & -i
            used += 1
        total, i = 0, bisect.bisect_right(order_ends, rs[j])
        while i > 0:
            total += pairs[i]
            i -= i & -i
        answer[j] = total  # viz: ask
    return answer


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, q = data[0], data[1]
    at = 2 + 2 * n
    for x in nested_pairs(data[2:at:2], data[3:at:2], data[at:at + 2 * q:2], data[at + 1:at + 2 * q:2]):
        print(x)


import bisect

main()
