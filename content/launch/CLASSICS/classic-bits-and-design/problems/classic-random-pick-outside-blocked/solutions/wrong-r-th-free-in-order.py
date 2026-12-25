import sys


def pick_free(n, blocked, rs):
    # blocked has the resting numbers; rs has the random numbers, each below n - len(blocked).
    k = n - len(blocked)
    resting = set(blocked)
    stand_in = {}
    up = k
    for low in sorted(b for b in blocked if b < k):
        while up in resting:
            up += 1
        stand_in[low] = up  # viz: pair
        up += 1
    out = []
    ordered = sorted(blocked)
    for r in rs:
        lo, hi = 0, len(ordered)
        while lo < hi:
            mid = (lo + hi) // 2
            if ordered[mid] - mid <= r:
                lo = mid + 1
            else:
                hi = mid
        drawn = r + lo
        out.append(drawn)
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m, q = data[:3]
    print(*pick_free(n, data[3:3 + m], data[3 + m:]))


main()
