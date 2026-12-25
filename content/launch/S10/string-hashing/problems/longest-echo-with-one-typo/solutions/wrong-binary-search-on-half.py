import sys
import random


def longest_echo(text):
    mod = (1 << 61) - 1
    base = random.randrange(500, mod - 500)
    n = len(text)
    h, pw = [0], [1]
    for ch in text:
        h.append((h[-1] * base + ord(ch)) % mod)
        pw.append(pw[-1] * base % mod)

    def ahead(x, y, cap):
        if cap <= 0 or text[x] != text[y]:
            return 0
        lo, hi = 1, cap
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if (h[x + mid] - h[y + mid] - (h[x] - h[y]) * pw[mid]) % mod == 0:
                lo = mid
            else:
                hi = mid - 1
        return lo

    def behind(x, y, cap):
        if cap <= 0 or text[x - 1] != text[y - 1]:
            return 0
        lo, hi = 1, cap
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if (h[x] - h[y] - (h[x - mid] - h[y - mid]) * pw[mid]) % mod == 0:
                lo = mid
            else:
                hi = mid - 1
        return lo

    def look(half):
        for x in range(0, n - half, half):
            y = x + half
            right, left = min(half, n - y), min(half, x)
            f0 = ahead(x, y, right)  # viz: front
            f1 = f0 if f0 == right else f0 + 1 + ahead(x + f0 + 1, y + f0 + 1, right - f0 - 1)
            b0 = behind(x, y, left)
            b1 = b0 if b0 == left else b0 + 1 + behind(x - b0 - 1, y - b0 - 1, left - b0 - 1)  # viz: back
            best = -1
            d = min(b0, half - 1)
            if d >= half - f1:
                best = d
            d = min(b1, half - 1)
            if d >= half - f0 and d > best:
                best = d
            if best >= 0:
                return half, x - best + 1
        return None

    lo, hi, found = 0, n // 2, (0, 0)
    while lo < hi:
        mid = (lo + hi + 1) // 2
        spot = look(mid)
        if spot:
            lo, found = mid, spot
        else:
            hi = mid - 1
    return found


def main():
    data = sys.stdin.read().split()
    print(*longest_echo(data[1]))


main()
