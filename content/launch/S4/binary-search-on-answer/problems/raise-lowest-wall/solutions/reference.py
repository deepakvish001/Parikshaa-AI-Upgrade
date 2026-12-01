import sys


def bags_needed(h, x):
    # Sandbags to lift every section below x up to x. Python ints never overflow, so no cap.
    return sum(x - v for v in h if v < x)


def main():
    data = sys.stdin.buffer.read().split()
    n, B = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:2 + n]]
    # Decision: can every section be at least x high with at most B bags?
    # A higher x never needs fewer bags, so the answer is the LAST x that works ("last true").
    low = min(h)
    lo, hi = low, low + B   # the lowest section is already low; all B bags on it give low + B
    ans = low
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        need = bags_needed(h, mid)   # viz: probe
        if need <= B:
            ans = mid
            lo = mid + 1
        else:
            hi = mid - 1
    print(ans)


main()
