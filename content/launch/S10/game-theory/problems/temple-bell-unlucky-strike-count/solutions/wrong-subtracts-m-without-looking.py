import sys


def smallest_strike(k, m, n):
    # Return the smallest winning number of strikes for n, or 0.
    if 2 * m <= k:
        period, losing = k + m + 1, (0, m)
    else:
        period, losing = m, (0,)
    r = n % period  # viz: day
    if r in losing:
        return 0
    if len(losing) == 2 and r > m:
        return r - m
    best = 0
    for t in losing:
        s = (r - t) % period
        if 1 <= s <= k and s != m and s <= n and (best == 0 or s < best):
            best = s
    return best


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    k, m, q = data[0], data[1], data[2]
    print("\n".join(str(smallest_strike(k, m, n)) for n in data[3:3 + q]))


main()
