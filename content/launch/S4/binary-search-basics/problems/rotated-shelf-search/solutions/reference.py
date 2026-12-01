import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # piv = index of the smallest number: the first i with a[i] <= a[n - 1] (true at i = n - 1).
    lo, hi, ans = 0, n - 1, n - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] <= a[n - 1]:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    piv = ans   # viz: pivot
    out = []
    for t in range(q):
        x = int(data[2 + n + t])
        # Sorted place s is sheet index (s + piv) % n: the plain search template over s = 0..n - 1.
        lo, hi = 0, n - 1
        pos = -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            idx = (mid + piv) % n
            if a[idx] == x:   # viz: probe
                pos = idx + 1
                break
            if a[idx] < x:
                lo = mid + 1
            else:
                hi = mid - 1
        out.append(pos)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
