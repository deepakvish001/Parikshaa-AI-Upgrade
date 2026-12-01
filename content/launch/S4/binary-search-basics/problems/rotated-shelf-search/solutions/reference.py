import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # piv = index of the smallest number: the first i with a[i] <= a[n - 1] (true at i = n - 1).
    lo, hi = 0, n - 1
    while lo < hi:
        mid = lo + (hi - lo) // 2
        if a[mid] <= a[n - 1]:
            hi = mid
        else:
            lo = mid + 1
    piv = lo   # viz: pivot
    out = []
    for t in range(q):
        x = int(data[2 + n + t])
        # Sorted place s is sheet index (s + piv) % n. Find the first place s with value >= x.
        lo, hi = 0, n
        while lo < hi:
            mid = lo + (hi - lo) // 2
            idx = (mid + piv) % n
            if a[idx] >= x:   # viz: probe
                hi = mid
            else:
                lo = mid + 1
        ans = -1
        if lo < n and a[(lo + piv) % n] == x:
            ans = (lo + piv) % n + 1
        out.append(ans)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
