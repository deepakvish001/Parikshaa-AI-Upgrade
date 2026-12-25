import sys
from collections import deque


def best_stretch(p, L, R):
    n = len(p)
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + p[i]
    dq = deque()
    best = None
    for e in range(L, n + 1):
        j = e - L
        while dq and pre[dq[-1]] >= pre[j]:
            dq.pop()
        dq.append(j)
        if dq[0] < e - R:
            dq.popleft()  # that start would make the stretch longer than R days
        if e < R:
            continue
        cand = pre[e] - pre[dq[0]]
        if best is None or cand > best:
            best = cand
    return best if best is not None else pre[n]


def main():
    data = sys.stdin.buffer.read().split()
    n, L, R = int(data[0]), int(data[1]), int(data[2])
    p = [int(v) for v in data[3:3 + n]]
    print(best_stretch(p, L, R))


main()
