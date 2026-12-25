import sys


def solve_bundles(a, b, m, lo, hi):
    # Return (count of x in lo..hi with a*x % m == b, smallest such x or -1).
    for x in range(lo, min(hi, lo + m - 1) + 1):
        if (a * x - b) % m == 0:
            first = x
            break
    old_r, r = a % m, m
    old_s, s = 1, 0
    while r:
        q = old_r // r
        old_r, r = r, old_r - q * r  # viz: gcd
        old_s, s = s, old_s - q * s
    g = old_r
    if b % g:
        return 0, -1
    step = m // g
    x0 = b // g * old_s % step
    first = lo + (x0 - lo) % step
    if first > hi:
        return 0, -1
    return (hi - first) // step + 1, first


def main():
    data = list(map(int, sys.stdin.read().split()))
    out = []
    for i in range(data[0]):
        count, first = solve_bundles(*data[1 + 5 * i: 6 + 5 * i])
        out.append(f"{count} {first}")
    print("\n".join(out))


main()
