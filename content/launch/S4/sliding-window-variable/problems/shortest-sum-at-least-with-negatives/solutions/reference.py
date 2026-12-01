import sys
from collections import deque


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # p[j] = a[0] + ... + a[j - 1], the total of the first j days; p[0] = 0.
    # The block of days i + 1 .. j totals p[j] - p[i].
    p = [0] * (n + 1)
    for i in range(n):
        p[i + 1] = p[i] + a[i]
    best = n + 1   # n + 1 means "no block found yet"
    dq = deque()   # candidate starts i, oldest first, with p[i] strictly increasing
    for j in range(n + 1):
        # The oldest start already reaches K with end j: record it, and drop it, because a later
        # end can only give that start a longer block.
        while dq and p[j] - p[dq[0]] >= k:
            i = dq.popleft()
            best = min(best, j - i)   # viz: front
        # A start with p[i] >= p[j] is older and not lower than j: start j beats it for every
        # future end, so it can never be the best start again.
        while dq and p[dq[-1]] >= p[j]:
            i = dq.pop()   # viz: back
        dq.append(j)   # viz: push
    print(best if best <= n else -1)


main()
