import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    h = [int(x) for x in data[2:2 + n]]
    # The top p: the first index i in 0..n-2 with h[i] > h[i + 1] (the path goes down right after i).
    # The test is false before the top and true from the top on. If it is never true, p = n - 1.
    lo, hi, p = 0, n - 2, n - 1
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        if h[mid] > h[mid + 1]:
            p = mid
            hi = mid - 1
        else:
            lo = mid + 1
    top = h[p]   # viz: top
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        if x > top:   # higher than the top: on no board
            out.append("-1")
            continue
        res = []
        # The rising side h[0..p] goes up: the plain search template.
        lo, hi = 0, p
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if h[mid] == x:
                res.append(mid + 1)   # viz: rise
                break
            if h[mid] < x:
                lo = mid + 1
            else:
                hi = mid - 1
        # The falling side h[p+1..n-1] goes down: the same template with the comparison turned round.
        lo, hi = p + 1, n - 1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if h[mid] == x:
                res.append(mid + 1)   # viz: fall
                break
            if h[mid] > x:
                lo = mid + 1
            else:
                hi = mid - 1
        out.append(" ".join(map(str, res)) if res else "-1")   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
