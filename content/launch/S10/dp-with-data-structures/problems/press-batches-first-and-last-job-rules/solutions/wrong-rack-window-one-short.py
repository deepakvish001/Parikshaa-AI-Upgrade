import sys


def count_batchings(n, a, b):
    # a[i], b[i] belong to job i (1-based, index 0 is unused). Return the count modulo 1000000007.
    mod = 1000000007
    tree = [0] * (n + 2)
    ways = [0] * (n + 1)
    ways[0] = 1
    waiting = [[] for _ in range(n + 1)]
    if a[1] <= n:
        waiting[a[1]].append(0)
    for i in range(1, n + 1):
        for j in waiting[i]:
            k = j + 1  # viz: open
            while k <= n + 1:
                tree[k] += ways[j]
                k += k & -k
        total = 0
        k = i
        while k > 0:
            total += tree[k]
            k &= k - 1
        k = min(i, max(0, i - b[i] + 1))
        while k > 0:
            total -= tree[k]
            k &= k - 1
        ways[i] = total % mod  # viz: ways
        if i < n and i + a[i + 1] <= n:
            waiting[i + a[i + 1]].append(i)
    return ways[n]


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    a = [0] + [int(x) for x in data[1:n + 1]]
    b = [0] + [int(x) for x in data[n + 1:2 * n + 1]]
    print(count_batchings(n, a, b))


main()
