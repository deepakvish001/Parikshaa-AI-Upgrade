import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, q = int(data[0]), int(data[1])
    a = [int(v) for v in data[2:2 + n]]
    out = []
    for k in range(q):
        x = int(data[2 + n + k])
        # First true: the first index with a[mid] >= x. n means "every room is below x".
        first = n
        lo, hi = 0, n - 1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if a[mid] >= x:
                first = mid  # viz: first-hit
                hi = mid - 1
            else:
                lo = mid + 1
        if first == n or a[first] != x:
            out.append("-1 -1")  # viz: absent
            continue
        # Last true: the last index with a[mid] <= x. It exists, because a[first] == x.
        last = -1
        lo, hi = 0, n - 1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if a[mid] <= x:
                last = mid  # viz: last-hit
                lo = mid + 1
            else:
                hi = mid - 1
        out.append(f"{first + 1} {last + 1}")  # viz: found
    sys.stdout.write("\n".join(out) + "\n")


main()
