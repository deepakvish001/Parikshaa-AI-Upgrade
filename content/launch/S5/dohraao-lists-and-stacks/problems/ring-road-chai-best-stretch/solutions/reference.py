import sys
from collections import deque


def best_stretch(a, k):
    n = len(a)
    # Walk the ring twice: index i of the long line is stop i % n. A stretch that wraps past
    # the last stop is a plain stretch of this long line. Ends up to n + k - 1 are enough.
    m = n + k - 1
    pre = [0] * (m + 1)
    for i in range(m):
        pre[i + 1] = pre[i] + a[i % n]
    # window holds start indices; their prefix sums grow from front to back.
    window = deque()
    best = None
    for j in range(1, m + 1):
        # The stretch ends after index j - 1; a new start j - 1 becomes possible.
        while window and pre[window[-1]] >= pre[j - 1]:
            window.pop()
        window.append(j - 1)
        # A start older than j - k would make the stretch longer than k stops.
        while window[0] < j - k:
            window.popleft()
        gain = pre[j] - pre[window[0]]  # viz: try
        if best is None or gain > best:
            best = gain  # viz: better
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    print(best_stretch(a, k))


main()
