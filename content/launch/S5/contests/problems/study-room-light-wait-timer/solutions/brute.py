import sys


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, m = data[0], data[1]
    visits = [(data[2 + 2 * i], data[3 + 2 * i]) for i in range(n)]

    def presses(k):
        total = 0
        for s, e in visits:
            earlier = [b for a, b in visits if a < s]
            if not earlier or max(earlier) + k < s:
                total += 1
        starts = [s for s, e in visits]
        for s in set(starts):
            earlier = [b for a, b in visits if a < s]
            if not earlier or max(earlier) + k < s:
                total -= starts.count(s) - 1
        return total

    lo, hi = 0, 10**9
    while lo < hi:
        mid = (lo + hi) // 2
        if presses(mid) <= m:
            hi = mid
        else:
            lo = mid + 1
    print(lo)


main()
