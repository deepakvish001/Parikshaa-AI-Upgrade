import sys
from collections import deque


def lightest_limit(n, k, a, b, w):
    # w is a list of n weights. Return the smallest strain or -1.
    pre = [0] * (n + 1)
    for i, x in enumerate(w):
        pre[i + 1] = pre[i] + x

    def possible(limit):
        none = n + 1
        trips = [none] * (n + 1)
        trips[0] = 0
        queue = deque()
        light = 0
        for i in range(1, n + 1):
            j = i - a
            if j >= 0 and trips[j] < none:
                while queue and trips[queue[-1]] >= trips[j]:
                    queue.pop()
                queue.append(j)
            while pre[i] - pre[light] > limit:
                light += 1
            low = light if light > i - b else i - b
            while queue and queue[0] < low:
                queue.popleft()
            if queue:
                trips[i] = trips[queue[0]] + 1
        return trips[n] <= k

    if not possible(pre[n]):
        return -1
    lo, hi = 1, pre[n]
    while lo < hi:
        mid = (lo + hi) // 2
        if possible(mid):  # viz: test
            hi = mid
        else:
            lo = mid + 1
    return lo


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, a, b = data[:4]
    print(lightest_limit(n, k, a, b, data[4:]))


main()
