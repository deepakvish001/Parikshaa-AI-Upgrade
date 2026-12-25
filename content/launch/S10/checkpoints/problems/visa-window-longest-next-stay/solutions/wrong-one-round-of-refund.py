import sys
from bisect import bisect_left


def longest_stays(first, last, w, l, starts):
    # Past visit i covers days first[i]..last[i]. Return one answer for every day in starts.
    pre = [0]
    for a, b in zip(first, last):
        pre.append(pre[-1] + b - a + 1)
    total = pre[-1]
    answers = []
    for s in starts:
        def old(edge):
            i = bisect_left(first, edge)
            return total - (pre[i - 1] + min(last[i - 1], edge - 1) - first[i - 1] + 1 if i else 0)

        guess = max(0, l - old(s - w + 1))
        lo = hi = max(0, l - old(s - w + max(1, guess)))
        while lo < hi:
            mid = (lo + hi + 1) // 2
            edge = s + mid - w
            i = bisect_left(first, edge)
            before = pre[i - 1] + min(last[i - 1], edge - 1) - first[i - 1] + 1 if i else 0
            if total - before + mid <= l:  # viz: try
                lo = mid
            else:
                hi = mid - 1
        answers.append(lo)  # viz: got
    return answers


def main():
    data = sys.stdin.read().split()
    n, q, w, l = map(int, data[:4])
    body = data[4:4 + 2 * n]
    first = [int(x) for x in body[0::2]]
    last = [int(x) for x in body[1::2]]
    starts = [int(x) for x in data[4 + 2 * n:]]
    print(*longest_stays(first, last, w, l, starts))


main()
