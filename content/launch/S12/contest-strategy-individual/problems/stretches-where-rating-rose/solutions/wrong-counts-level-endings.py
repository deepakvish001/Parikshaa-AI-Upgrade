import sys
from bisect import bisect_left


def rising_stretches(start, floor, delta):
    n = len(delta)
    gap = start - floor
    pre = [0]
    for d in delta:
        pre.append(pre[-1] + d)
    values = sorted(set(pre))
    asks = [[] for _ in range(n + 1)]
    low_values, low_at = [], []
    total = 0
    for r in range(1, n + 1):
        while low_values and low_values[-1] >= pre[r - 1]:
            low_values.pop()
            low_at.pop()
        low_values.append(pre[r - 1])
        low_at.append(r - 1)
        k = bisect_left(low_values, pre[r] - gap)
        last = low_at[k - 1] + 1 if k else 0  # viz: end
        total += last
        key = bisect_left(values, pre[r] + 1)
        asks[r].append((key, 1))
        if last:
            asks[last].append((key, -1))
    m = len(values)
    tree = [0] * (m + 1)
    for t in range(1, n + 1):
        i = bisect_left(values, pre[t - 1]) + 1
        while i <= m:
            tree[i] += 1
            i += i & -i
        for key, sign in asks[t]:
            while key:
                total += sign * tree[key]
                key &= key - 1
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, start, floor = data[:3]
    print(rising_stretches(start, floor, data[3:]))


main()
