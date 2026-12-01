import sys
from collections import deque


def best_stretch(p, L, R):
    # pre[i] = p[0] + ... + p[i - 1]. The stretch of days j + 1 .. e (1-based) earns pre[e] - pre[j],
    # and its length e - j must be between L and R, so j runs over e - R .. e - L.
    # For each end e, take the smallest pre[j] in that window: dq keeps j with rising pre[j].
    n = len(p)
    pre = [0] * (n + 1)
    for i in range(n):
        pre[i + 1] = pre[i] + p[i]
    dq = deque()
    best = None
    for e in range(L, n + 1):
        j = e - L  # the newest start allowed for this end
        while dq and pre[dq[-1]] >= pre[j]:
            dq.pop()
        dq.append(j)  # viz: push
        if dq[0] < e - R:
            dq.popleft()  # that start would make the stretch longer than R days
        cand = pre[e] - pre[dq[0]]  # viz: take
        if best is None or cand > best:
            best = cand
    return best


def main():
    data = sys.stdin.buffer.read().split()
    n, L, R = int(data[0]), int(data[1]), int(data[2])
    p = [int(v) for v in data[3:3 + n]]
    print(best_stretch(p, L, R))


main()
