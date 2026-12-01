import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = data[2:2 + n]   # the diary names in dictionary order
    out = []
    for k in range(q):
        p = data[2 + n + k]
        end = p + "{"   # '{' is the character right after 'z', so every name starting with p is < end
        # first true: the first index whose name is >= p (n if none)
        lo, hi = 0, n - 1
        L = n
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if a[mid] >= p:
                L = mid
                hi = mid - 1
            else:
                lo = mid + 1
        # first true: the first index whose name is >= end (n if none)
        lo, hi = 0, n - 1   # viz: first
        R = n
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if a[mid] >= end:
                R = mid
                hi = mid - 1
            else:
                lo = mid + 1
        cnt = R - L   # viz: count
        out.append(cnt)
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
