import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    f = [0] + [int(x) for x in data[2:2 + n - 1]]   # f[i] = fare from stop i to stop i + 1, i = 1..n - 1
    # p[i] = fare from stop 1 to stop i, so the fare from l to r is p[r] - p[l]
    p = [0] * (n + 1)
    for i in range(2, n + 1):
        p[i] = p[i - 1] + f[i - 1]   # viz: prefix
    out = []
    pos = 2 + n - 1
    for _ in range(q):
        l, b = int(data[pos]), int(data[pos + 1])
        pos += 2
        lim = p[l] + b   # stop r is reachable when p[r] <= lim
        # last true on r in l..n: p[r] <= lim is true, ..., true, false, ... (true at r = l)
        lo, hi, ans = l, n, l
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if p[mid] <= lim:
                ans = mid
                lo = mid + 1
            else:
                hi = mid - 1
        out.append(ans)   # viz: rider
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
