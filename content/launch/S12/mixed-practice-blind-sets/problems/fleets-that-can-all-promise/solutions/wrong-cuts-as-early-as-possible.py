import sys


def best_promise(n, k, low, a):
    # a[0..n-1] are the powers. Return the largest promise, or -1.
    if k * low > n:
        return -1
    values = sorted(set(a))
    size = 2 * n + 1
    none = -10**9

    def keeps(x):
        prefix = [0] * (n + 1)
        for i in range(n):
            prefix[i + 1] = prefix[i] + (1 if a[i] >= x else -1)
        start = count = 0
        for i in range(1, n + 1):
            if i - start >= low and prefix[i] >= prefix[start]:
                start = i
                count += 1
        return count >= k and prefix[n] >= 0
        tree = [none] * (size + 1)
        dp = [none] * (n + 1)
        dp[0] = 0
        for i in range(low, n + 1):
            j = i - low
            count = dp[j]
            if count >= 0:
                at = prefix[j] + n + 1
                while at <= size:
                    if tree[at] < count:
                        tree[at] = count
                    at += at & -at
            at = prefix[i] + n + 1
            found = none
            while at:
                if tree[at] > found:
                    found = tree[at]
                at &= at - 1
            if found >= 0:
                dp[i] = found + 1
        return dp[n] >= k

    left, right = 0, len(values) - 1
    while left < right:
        mid = (left + right + 1) // 2  # viz: mid
        if keeps(values[mid]):
            left = mid  # viz: up
        else:
            right = mid - 1  # viz: down
    return values[left]


def main():
    data = sys.stdin.read().split()
    n, k, low = int(data[0]), int(data[1]), int(data[2])
    a = [int(x) for x in data[3:]]
    print(best_promise(n, k, low, a))


main()
