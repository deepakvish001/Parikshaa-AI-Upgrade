import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    points = [int(x) for x in data[2 + n:2 + n + q]]
    out = []
    for p in points:
        # lowerBound: the first index i with a[i] >= p, or n when every stop is left of p.
        # Invariant: every index before lo is < p, every index from hi on is >= p.
        lo, hi = 0, n
        while lo < hi:
            mid = lo + (hi - lo) // 2  # viz: probe
            if a[mid] < p:
                lo = mid + 1
            else:
                hi = mid
        i = lo
        # The nearest stop is a[i - 1] (the last stop left of p) or a[i] (the first stop at or right of p).
        # On a tie the left one wins, because its position is smaller.
        if i == n or (i > 0 and p - a[i - 1] <= a[i] - p):
            ans = a[i - 1]
        else:
            ans = a[i]
        out.append(ans)  # viz: pick
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
