import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    s = [int(v) for v in data[2:2 + 2 * n:2]]   # s[0..n-1], the start minutes, increasing
    d = [int(v) for v in data[3:3 + 2 * n:2]]   # d[0..n-1], how many minutes each booking lasts
    out = []
    for j in range(q):
        t = int(data[2 + 2 * n + j])
        # last true of "s[i] <= t": the last booking that has started by minute t
        lo, hi = 0, n - 1
        idx = -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2   # viz: probe
            if s[mid] <= t:
                idx = mid
                lo = mid + 1
            else:
                hi = mid - 1
        if idx >= 0 and t < s[idx] + d[idx]:
            ans = idx + 1
        else:
            ans = 0
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
