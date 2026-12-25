import sys
from collections import deque
from math import gcd


def best_ratio(w, s, c):
    # s and c are lists of the same length. Return (p, q) in lowest terms.
    n = len(s)
    p, q = 0, 1
    while True:
        best = [0] * (n + 1)
        seen = [0] * (n + 1)
        paid = [0] * (n + 1)
        window = deque([0])
        for i in range(1, n + 1):
            if window[0] < i - w:
                window.popleft()
            j = window[0]
            best[i] = best[j] + s[i - 1] * q - p * c[i - 1]  # viz: post
            seen[i] = seen[j] + s[i - 1]
            paid[i] = paid[j] + c[i - 1]
            while window and best[window[-1]] <= best[i]:
                window.pop()
            window.append(i)
        end = max(range(n - w + 1, n + 1), key=best.__getitem__)
        if best[end] <= 0:
            return p, q
        g = gcd(seen[end], paid[end])
        p, q = seen[end] // g, paid[end] // g  # viz: better


def main():
    data = sys.stdin.read().split()
    n, w = int(data[0]), int(data[1])
    s = [int(x) for x in data[2:2 + n]]
    c = [int(x) for x in data[2 + n:2 + 2 * n]]
    print(*best_ratio(w, s, c))


main()
