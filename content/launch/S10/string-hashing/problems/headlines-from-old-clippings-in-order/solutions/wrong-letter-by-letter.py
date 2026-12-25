import sys
import random
from functools import cmp_to_key


def sort_headlines(page, headlines):
    # headlines[i] is a list of (l, r) pairs.
    mod = (1 << 61) - 1
    base = random.randrange(500, mod - 500)
    value, pw = [0], [1]
    for ch in page:
        value.append((value[-1] * base + ord(ch)) % mod)
        pw.append(pw[-1] * base % mod)

    def same(x, y, length):
        return (value[x + length] - value[y + length] - (value[x] - value[y]) * pw[length]) % mod == 0

    def compare(a, b):
        first, second = headlines[a], headlines[b]
        i = j = 0
        x, xe = first[0][0] - 1, first[0][1]
        y, ye = second[0][0] - 1, second[0][1]
        while True:
            length = min(xe - x, ye - y)  # viz: piece
            if not same(x, y, length):
                lo, hi = 0, length - 1
                while lo < hi:
                    mid = (lo + hi + 1) // 2
                    if same(x, y, mid):
                        lo = mid
                    else:
                        hi = mid - 1
                return -1 if page[x + lo] < page[y + lo] else 1  # viz: differ
            x += length
            y += length
            if x == xe:
                i += 1
                if i < len(first):
                    x, xe = first[i][0] - 1, first[i][1]
            if y == ye:
                j += 1
                if j < len(second):
                    y, ye = second[j][0] - 1, second[j][1]
            if i == len(first) or j == len(second):
                break
        if i == len(first) and j == len(second):
            return a - b
        return -1 if i == len(first) else 1  # viz: ended

    def letters(a):
        for l, r in headlines[a]:
            for k in range(l - 1, r):
                yield page[k]

    def slow(a, b):
        u, v = letters(a), letters(b)
        while True:
            p, q = next(u, ""), next(v, "")
            if p != q:
                return -1 if p < q else 1
            if not p:
                return a - b

    order = sorted(range(len(headlines)), key=cmp_to_key(slow))
    return [k + 1 for k in order]


def main():
    data = sys.stdin.read().split()
    h = int(data[1])
    at = 3
    headlines = []
    for _ in range(h):
        end = at + 1 + 2 * int(data[at])
        headlines.append([(int(data[k]), int(data[k + 1])) for k in range(at + 1, end, 2)])
        at = end
    print(*sort_headlines(data[2], headlines))


main()
