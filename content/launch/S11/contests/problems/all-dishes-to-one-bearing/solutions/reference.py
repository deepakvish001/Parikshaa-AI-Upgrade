import sys


def least_energy(n, M, p, q, a):
    # Forward costs p a notch, backward q. Return the smallest total.
    a = sorted(a)
    b = a + [v + M for v in a]
    pre = [0] * (2 * n + 1)
    for i in range(2 * n):
        pre[i + 1] = pre[i] + b[i]
    reach = q * M // (p + q)
    best = None
    lo = mid = hi = 0
    for k in range(n):
        x = a[k] + M
        while hi < 2 * n and b[hi] <= x:
            hi += 1
        while b[lo] <= x - M:
            lo += 1
        while b[mid] < x - reach:
            mid += 1
        back = q * ((M - x) * (mid - lo) + pre[mid] - pre[lo])
        forth = p * (x * (hi - mid) - (pre[hi] - pre[mid]))
        total = back + forth  # viz: try
        if best is None or total < best:
            best = total
    return best


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, M, p, q = data[:4]
    print(least_energy(n, M, p, q, data[4:]))


main()
