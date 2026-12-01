import sys


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    a = data[2:2 + n]   # the names of the sorted book; strings compare in dictionary order
    out = []
    pos = 2 + n
    for _ in range(q):
        x, y = data[pos], data[pos + 1]
        pos += 2
        # first true: the first line whose name is >= x (n if there is none)
        lo, hi = 0, n - 1
        f = n
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if a[mid] >= x:
                f = mid
                hi = mid - 1
            else:
                lo = mid + 1
        # last true: the last line whose name is <= y (-1 if there is none)
        lo, hi = 0, n - 1
        l = -1
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if a[mid] <= y:
                l = mid
                lo = mid + 1
            else:
                hi = mid - 1
        has_x = f < n and a[f] == x   # viz: bounds
        has_y = l >= 0 and a[l] == y
        ans = l - f + 1 if has_x and has_y else 0
        out.append(ans)   # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
