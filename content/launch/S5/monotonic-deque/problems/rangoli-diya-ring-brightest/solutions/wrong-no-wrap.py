import sys
from collections import deque


def arc_max(b, k):
    # bug: treats the diyas as a straight line, so an arc near the end is cut short instead of going round
    n = len(b)
    best = [0] * n
    dq = deque()
    for i in range(n):
        while dq and b[dq[-1]] <= b[i]:
            dq.pop()
        dq.append(i)
        if dq[0] <= i - k:
            dq.popleft()
        if i >= k - 1:
            best[i - k + 1] = b[dq[0]]
    # the last k - 1 starts: take what is left of the line
    for s in range(n - k + 1, n):
        best[s] = max(b[s:])
    return best


data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
b = [int(v) for v in data[2:2 + n]]
sys.stdout.write(" ".join(map(str, arc_max(b, k))) + "\n")
