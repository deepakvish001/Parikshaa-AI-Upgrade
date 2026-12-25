import sys
import random
from bisect import bisect_right


def common_starts(keys, queries):
    # queries[i] = (l1, r1, l2, r2).
    mod = (1 << 61) - 1
    base = random.randrange(500, mod - 500)
    pw = [1]
    for _ in keys:
        pw.append(pw[-1] * base % mod)
    screen = [0]
    height = [0]
    value = [0]
    times = [[0]]
    debt = 0
    for t, key in enumerate(keys, 1):
        if key == "-" and len(screen) == 1:
            debt += 1
        if key != "-" and debt:
            debt -= 1
        elif key != "-":
            screen.append((screen[-1] * base + ord(key)) % mod)
        elif len(screen) > 1:
            screen.pop()
        d = len(screen) - 1
        height.append(d)
        value.append(screen[-1])
        if d == len(times):
            times.append([])
        times[d].append(t)
    low = [height]
    step = 1
    while 2 * step <= len(height):
        low.append(list(map(min, low[-1][:-step], low[-1][step:])))
        step *= 2

    def floor_of(l, r):
        k = (r - l + 2).bit_length() - 1
        return min(low[k][l - 1], low[k][r - (1 << k) + 1])

    def state(d, r):
        return value[times[d][bisect_right(times[d], r) - 1]]

    res = []
    for l1, r1, l2, r2 in queries:
        m1, m2 = floor_of(l1, r1), floor_of(l2, r2)  # viz: cut
        base1, base2 = state(m1, r1), state(m2, r2)
        lo, hi = 0, min(height[r1] - m1, height[r2] - m2)
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if (state(m1 + mid, r1) - state(m2 + mid, r2) - (base1 - base2) * pw[mid]) % mod == 0:
                lo = mid
            else:
                hi = mid - 1
        res.append(lo)  # viz: found
    return res


def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    queries = [tuple(map(int, data[3 + 4 * k: 7 + 4 * k])) for k in range(q)]
    print(*common_starts(data[2], queries), sep="\n")


main()
