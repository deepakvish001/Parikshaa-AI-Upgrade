import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    t = sorted(int(x) for x in data[2:2 + n])   # shortest problems first
    # pre[k] = time of the k shortest problems; pre[0] = 0, and pre only grows
    pre = [0] * (n + 1)
    for k in range(1, n + 1):
        pre[k] = pre[k - 1] + t[k - 1]   # viz: prefix
    out = []
    pos = 2 + n
    for _ in range(q):
        b = int(data[pos])
        pos += 1
        # last k with pre[k] <= b, closed template (pre[0] = 0 always fits)
        lo, hi, ans = 0, n, -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if pre[mid] <= b:
                ans = mid
                lo = mid + 1
            else:
                hi = mid - 1
        out.append(f"{ans} {pre[ans]}")   # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
