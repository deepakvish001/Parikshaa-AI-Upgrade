import sys


def rest_rider(n, a):
    # Return (smallest gap, smallest stamina of a rider who can rest).
    b = sorted(a)
    m = n // 2
    top = 10**9
    pre_hi, pre_lo = [0] * (m + 1), [top] * (m + 1)
    for i in range(m):
        s = b[i] + b[2 * m - i]
        pre_hi[i + 1] = max(pre_hi[i], s)
        pre_lo[i + 1] = min(pre_lo[i], s)
    q_hi, q_lo = [0] * (m + 1), [top] * (m + 1)
    r_hi, r_lo = [0] * (m + 1), [top] * (m + 1)
    for i in range(m - 1, -1, -1):
        s = b[i + 1] + b[2 * m - i]
        q_hi[i], q_lo[i] = max(q_hi[i + 1], s), min(q_lo[i + 1], s)
        t = b[i] + b[2 * m - 1 - i]
        r_hi[i], r_lo[i] = max(r_hi[i + 1], t), min(r_lo[i + 1], t)
    best, who = top, 0
    for r in [0, m, n - 1]:
        if r <= m:
            gap = max(pre_hi[r], q_hi[r]) - min(pre_lo[r], q_lo[r])  # viz: try
        else:
            k = 2 * m - r
            gap = max(pre_hi[k], r_hi[k]) - min(pre_lo[k], r_lo[k])  # viz: late
        if gap < best:
            best, who = gap, b[r]
    return best, who


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:]]
    print(*rest_rider(n, a))


main()
