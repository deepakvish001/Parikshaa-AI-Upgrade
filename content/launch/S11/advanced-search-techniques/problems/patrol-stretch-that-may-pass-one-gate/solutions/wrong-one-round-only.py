import sys


def best_stretch(L, a, b):
    # Return (p, q): the best total a / total b in lowest terms.
    n = len(a)
    p, q = 0, 1
    for round_ in range(3):
        if round_ == 2:
            return p, q
        c = [x * q - y * p for x, y in zip(a, b)]
        sa, sb, pre = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
        for i in range(n):
            sa[i + 1] = sa[i] + a[i]
            sb[i + 1] = sb[i] + b[i]
            pre[i + 1] = pre[i] + c[i]
        best = skipped = None
        low = 0
        window = deque()
        for r in range(n):
            while window and c[window[-1]] >= c[r]:
                window.pop()
            window.append(r)
            if window[0] <= r - L:
                window.popleft()
            if r < L - 1:
                continue
            if skipped is not None:
                skipped = (skipped[0] + c[r], skipped[1] + a[r], skipped[2] + b[r])
            start = r - L + 1
            k = window[0]
            exact = (pre[r + 1] - pre[start] - c[k], sa[r + 1] - sa[start] - a[k], sb[r + 1] - sb[start] - b[k])
            if skipped is None or exact[0] > skipped[0]:
                skipped = exact
            if pre[start] < pre[low]:
                low = start
            whole = (pre[r + 1] - pre[low], sa[r + 1] - sa[low], sb[r + 1] - sb[low])
            last = (pre[r] - pre[low], sa[r] - sa[low], sb[r] - sb[low])
            if r - low >= L - 1 and last[0] > skipped[0]:
                skipped = last
            top = whole if whole[0] >= skipped[0] else skipped
            if best is None or top[0] > best[0]:
                best = top
        if best[0] <= 0:  # viz: round
            return p, q
        g = math.gcd(best[1], best[2])
        p, q = best[1] // g, best[2] // g


def main():
    d = list(map(int, sys.stdin.read().split()))
    n = d[0]
    print(*best_stretch(d[1], d[2:2 + n], d[2 + n:]))


import math
from collections import deque

main()
