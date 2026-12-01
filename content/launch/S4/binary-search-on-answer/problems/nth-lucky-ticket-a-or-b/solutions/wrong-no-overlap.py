import sys

# Wrong: counts mid // a + mid // b and forgets that a ticket divisible by both a and b is
# counted twice. The count is too big, so the search stops too early.


def main():
    data = sys.stdin.read().split()
    q = int(data[0])
    out = []
    for t in range(q):
        n, a, b = int(data[1 + 3 * t]), int(data[2 + 3 * t]), int(data[3 + 3 * t])
        lo, hi = 1, n * min(a, b)
        ans = hi
        while lo <= hi:
            mid = lo + (hi - lo) // 2
            if mid // a + mid // b >= n:
                ans = mid
                hi = mid - 1
            else:
                lo = mid + 1
        out.append(ans)
    print("\n".join(map(str, out)))


main()
