import sys


def last_moment(n, chair, families):
    # Return a list with one answer for every family.
    k = len(chair)
    size = [0] * (n + 2)
    taken = [False] * (n + 2)
    for c in chair:
        taken[c] = True
    best = [0] * (k + 1)
    run = 0
    for c in range(1, n + 2):
        if c <= n and not taken[c]:
            run += 1
        elif run:
            size[c - 1] = size[c - run] = run
            best[k] = max(best[k], run)
            run = 0
    for t in range(k, 0, -1):
        c = chair[t - 1]
        taken[c] = False
        left = size[c - 1] if c > 1 and not taken[c - 1] else 0
        right = size[c + 1] if c < n and not taken[c + 1] else 0
        joined = left + right + 1
        size[c - left] = size[c + right] = joined
        best[t - 1] = max(best[t], joined)  # viz: free
    out = []
    for f in families:
        lo, hi = 0, k + 1
        while lo < hi:
            mid = (lo + hi) // 2
            if best[mid] >= f:
                lo = mid + 1
            else:
                hi = mid
        out.append(lo if 0 < lo <= k else lo - 1)
    return out


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, q = data[:3]
    print(*last_moment(n, data[3:3 + k], data[3 + k:]))


main()
