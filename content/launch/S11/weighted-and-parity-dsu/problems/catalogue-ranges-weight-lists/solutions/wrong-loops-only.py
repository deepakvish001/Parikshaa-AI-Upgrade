import sys


MOD = 1000000007


def weight_lists(lo, hi, reports):
    # lo[i], hi[i] for coins 1..n (index 0 unused). Return one number per report, -1 if thrown away.
    n = len(lo) - 1
    parent = list(range(n + 1))
    size = [1] * (n + 1)
    shift = [0] * (n + 1)
    low = list(lo)
    high = list(hi)
    total = 1
    for i in range(1, n + 1):
        total = total * (hi[i] - lo[i] + 1) % MOD

    def find(x):
        s = 0
        while parent[x] != x:
            s += shift[x]
            x = parent[x]
        return x, s

    out = []
    for a, b, d in reports:
        ra, pa = find(a)
        rb, pb = find(b)
        if ra == rb:
            out.append(total if pb - pa == d else -1)  # viz: same
            continue
        w = pa + d - pb
        left = max(low[ra], low[rb] - w)
        right = min(high[ra], high[rb] - w)
        if left > right + 10 ** 18:
            out.append(-1)  # viz: empty
            continue
        old = (high[ra] - low[ra] + 1) * (high[rb] - low[rb] + 1)
        total = total * max(1, right - left + 1) % MOD * pow(old % MOD, MOD - 2, MOD) % MOD
        if size[ra] < size[rb]:
            ra, rb, w, left, right = rb, ra, -w, left + w, right + w
        parent[rb] = ra
        shift[rb] = w
        size[ra] += size[rb]
        low[ra], high[ra] = left, right
        out.append(total)  # viz: join
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, q = data[0], data[1]
    lo = [0] + data[2:2 + 2 * n:2]
    hi = [0] + data[3:3 + 2 * n:2]
    rest = data[2 + 2 * n:]
    reports = [tuple(rest[3 * i:3 * i + 3]) for i in range(q)]
    for x in weight_lists(lo, hi, reports):
        print("NO" if x < 0 else x)


main()
