import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        # Invariant: every price left of lo is <= x, every price right of hi is > x.
        lo, hi = 0, n - 1
        best = -1  # the costliest affordable price seen so far
        while lo <= hi:
            mid = lo + (hi - lo) // 2  # viz: look
            if a[mid] <= x:
                best = a[mid]  # affordable: keep it, then try to the right for a costlier one
                lo = mid + 1
            else:
                hi = mid - 1  # too costly: everything from mid to the right is too costly
        out.append(str(best))  # viz: answer
    sys.stdout.write("\n".join(out) + "\n")


main()
