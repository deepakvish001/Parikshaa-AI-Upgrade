import sys
from collections import deque

# Mistake: starts the answer at 0, as if Raju could work no stop at all. When every stop loses
# money the answer must still be one stop (a negative number), but this prints 0.


def best_stretch(a, k):
    n = len(a)
    m = n + k - 1
    pre = [0] * (m + 1)
    for i in range(m):
        pre[i + 1] = pre[i] + a[i % n]
    window = deque()
    best = 0
    for j in range(1, m + 1):
        while window and pre[window[-1]] >= pre[j - 1]:
            window.pop()
        window.append(j - 1)
        while window[0] < j - k:
            window.popleft()
        best = max(best, pre[j] - pre[window[0]])
    return best


data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
print(best_stretch([int(v) for v in data[2:2 + n]], k))
