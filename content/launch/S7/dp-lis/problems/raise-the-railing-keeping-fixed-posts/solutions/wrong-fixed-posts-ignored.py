import sys


def fewest_recuts(n, g, a, f):
    # Return the smallest number of posts to recut, or -1.
    from bisect import bisect_right

    b = [a[i] - i * g for i in range(n)]
    f = [0] * n
    low = -(10**18)
    kept = 0
    free = []
    for i in range(n + 1):
        if i < n and not f[i]:
            free.append(b[i])  # viz: wait
            continue
        high = b[i] if i < n else 10**18
        if high < low:
            return -1
        ends = []
        for x in free:
            if low <= x <= high:
                k = bisect_right(ends, x)
                ends[k:k + 1] = [x]
        kept += len(ends) + (i < n)  # viz: close
        low, free = high, []
    return n - kept


def main():
    data = [int(x) for x in sys.stdin.read().split()]
    n, g = data[0], data[1]
    print(fewest_recuts(n, g, data[2:n + 2], data[n + 2:]))


main()
