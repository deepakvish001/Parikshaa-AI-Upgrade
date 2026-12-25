import sys


def count_towers(n, d, e, lo, hi):
    mod = 1000000007
    top = max(hi)
    cur = [0] * (top + 1)
    for x in range(lo[0], hi[0] + 1):
        cur[x] = 1
    for i in range(1, n):
        p = list(accumulate(cur))
        q = [0] * (e + 1) + p + [p[-1]] * (e + 1)
        nxt = [0] * (top + 1)
        for x in range(lo[i], hi[i] + 1):
            ways = q[x + 2 * e + 1] - q[x]
            if d:
                ways -= q[x + e + d] - q[x + e + 1 - d]
            nxt[x] = ways % mod  # viz: fill
        cur = nxt
    return sum(cur) % mod


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, d, e = data[0], data[1], data[2]
    print(count_towers(n, d, e, data[3::2], data[4::2]))


from itertools import accumulate
main()
