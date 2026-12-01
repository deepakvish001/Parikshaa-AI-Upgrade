import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(x) for x in data[2:2 + n]]
    # piv = the turn: the first i with a[i] <= a[n - 1] (true at i = n - 1). a[piv] is the lightest chain.
    lo, hi, ans = 0, n - 1, n - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if a[mid] <= a[n - 1]:
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    piv = ans   # viz: turn
    # Heavy run a[0..piv - 1], light run a[piv..n - 1]: both sorted, and every heavy weight > every light weight.
    out = []
    for t in range(q):
        x = int(data[2 + n + t])
        # Floor: the last i with a[i] <= x. In the heavy run when it is not empty and a[0] <= x, else in the light run.
        if piv > 0 and a[0] <= x:
            lo, hi = 0, piv - 1
        else:
            lo, hi = piv, n - 1
        f = -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if a[mid] <= x:
                f = mid
                lo = mid + 1
            else:
                hi = mid - 1
        fl = a[f] if f >= 0 else -1   # viz: floor
        # Ceil: the first i with a[i] >= x. In the light run when x <= a[n - 1], else in the heavy run.
        if x <= a[n - 1]:
            lo, hi = piv, n - 1
        else:
            lo, hi = 0, piv - 1
        c = -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if a[mid] >= x:
                c = mid
                hi = mid - 1
            else:
                lo = mid + 1
        ce = a[c] if c >= 0 else -1
        out.append(f"{fl} {ce}")   # viz: ceil
    sys.stdout.write("\n".join(out) + "\n")


main()
