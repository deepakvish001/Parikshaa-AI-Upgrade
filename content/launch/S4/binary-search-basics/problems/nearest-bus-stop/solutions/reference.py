import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    points = [int(x) for x in data[2 + n:2 + n + q]]
    out = []
    for p in points:
        # lowerBound with the course template: i = the first index with a[i] >= p, or n if none.
        # The range still to check is [lo, hi]; i is the best answer found so far.
        lo, hi, i = 0, n - 1, n
        while lo <= hi:
            mid = lo + (hi - lo) // 2  # viz: probe
            if a[mid] >= p:
                i = mid  # a candidate; a better one can only be to the left
                hi = mid - 1
            else:
                lo = mid + 1
        # The nearest stop is a[i - 1] (the last stop left of p) or a[i] (the first stop at or right of p).
        # On a tie the left one wins, because its position is smaller.
        if i == n or (i > 0 and p - a[i - 1] <= a[i] - p):
            ans = a[i - 1]
        else:
            ans = a[i]
        out.append(ans)  # viz: pick
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
