import sys


def cows_that_fit(x, c, d):
    # Greedy check: the first cow takes the first stall; each next cow takes the first stall
    # at least d metres after the last cow. Stop as soon as c cows have a stall.
    placed = 1
    last = x[0]
    for i in range(1, len(x)):
        if x[i] - last >= d:
            placed += 1
            last = x[i]
            if placed == c:
                break
    return placed


def main():
    data = sys.stdin.buffer.read().split()
    n, c = int(data[0]), int(data[1])
    x = sorted(int(v) for v in data[2:2 + n])
    # Last true: the largest d for which c cows fit. d = 0 always works.
    lo, hi = 0, (x[-1] - x[0]) // (c - 1)
    ans = 0
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        placed = cows_that_fit(x, c, mid)
        if placed >= c:
            ans = mid  # viz: works
            lo = mid + 1
        else:
            hi = mid - 1  # viz: fails
    print(ans)  # viz: answer


main()
