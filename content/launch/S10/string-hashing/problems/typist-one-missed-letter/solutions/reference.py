import sys
import random


def missed_letter(page, queries):
    mod = (1 << 61) - 1
    base = random.randrange(500, mod - 500)
    h = [0]
    pw = [1]
    for ch in page:
        h.append((h[-1] * base + ord(ch)) % mod)
        pw.append(pw[-1] * base % mod)
    res = []
    for a, b, m in queries:
        x, y = a - 1, b - 1
        lo, hi = 0, m
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if (h[x + mid] - h[y + mid] - (h[x] - h[y]) * pw[mid]) % mod == 0:
                lo = mid
            else:
                hi = mid - 1
        p = lo  # viz: front
        ex, ey = x + m + 1, y + m
        lo, hi = 0, m
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if (h[ex] - h[ey] - (h[ex - mid] - h[ey - mid]) * pw[mid]) % mod == 0:
                lo = mid
            else:
                hi = mid - 1
        t = lo  # viz: back
        res.append(max(0, p + t - m + 1))  # viz: count
    return res


def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    queries = [tuple(map(int, data[3 + 3 * k: 6 + 3 * k])) for k in range(q)]
    print(*missed_letter(data[2], queries), sep="\n")


main()
