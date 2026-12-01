import sys


def main():
    data = sys.stdin.buffer.read().split()
    n, k = int(data[0]), int(data[1])
    s = [int(x) for x in data[2:2 + 2 * n:2]]   # s[i]: base price of row i (0-based)
    d = [int(x) for x in data[3:3 + 2 * n:2]]   # d[i]: price of 1 extra night in row i

    def count_at_most(x):
        # Staircase: j is the number of cells of row i with price <= x. It only moves left as i goes down.
        j = n
        total = 0
        for i in range(n):
            while j > 0 and s[i] + (j - 1) * d[i] > x:
                j -= 1
            if j == 0:
                break
            total += j
            if total > k:
                return total   # cap at "more than k", to match the test below
        return total

    lo = s[0]                        # the cheapest cell, row 1, column 1
    hi = s[n - 1] + (n - 1) * d[n - 1]   # the costliest cell, row n, column n
    ans = hi
    while lo <= hi:
        mid = lo + (hi - lo) // 2
        cnt = count_at_most(mid)
        if cnt > k:   # "more than k cells" instead of "at least k"
            ans = mid
            hi = mid - 1
        else:
            lo = mid + 1
    sys.stdout.write(str(ans) + "\n")


main()
