import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    d, r = [], []   # change i starts on day d[i] with the rate r[i]; days are strictly increasing
    for i in range(n):
        d.append(int(data[2 + 2 * i]))
        r.append(int(data[3 + 2 * i]))   # viz: load
    out = []
    pos = 2 + 2 * n
    for k in range(q):
        t = int(data[pos + k])
        # last true: the last change whose day is <= t (idx = -1 if t is before every change)
        lo, hi = 0, n - 1
        idx = -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if d[mid] <= t:
                idx = mid
                lo = mid + 1
            else:
                hi = mid - 1
        ans = r[idx] if idx >= 0 else -1
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
