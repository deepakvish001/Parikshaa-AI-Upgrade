import sys


def kth_sack(n, k, a, s, r):
    # a, s, r are lists of n numbers. Return (minute, porter), porters counted from 1.
    porters = [(x, y, y * x + z) for x, y, z in zip(a, s, r)]

    def done(i, t):
        x, y, cycle = porters[i]
        full, rest = divmod(t, cycle)
        part = rest // x
        return full * y + (part if part < y else y)

    lo = 1
    hi = min(k * a[i] + (k - 1) // s[i] * r[i] for i in range(n))
    while lo < hi:
        mid = (lo + hi) // 2
        total = 0
        for x, y, cycle in porters:
            full, rest = divmod(mid, cycle)
            part = rest // x
            total += full * y + (part if part < y else y)
            if total >= k:
                break
        if total >= k:  # viz: test
            hi = mid
        else:
            lo = mid + 1
    need = k - sum(done(i, lo - 1) for i in range(n))
    for i in range(n):
        if done(i, lo) > done(i, lo - 1):
            need -= 1
            if need == 0:
                return lo, i + 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k = data[0], data[1]
    print(*kth_sack(n, k, data[2::3], data[3::3], data[4::3]))


main()
