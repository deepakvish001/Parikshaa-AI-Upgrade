import sys


def free_lockers(n, val, left, right, asks):
    # Return one locker number for every lucky number in asks.
    a, stack, node = [], [], 1
    while stack or node:
        while node:
            stack.append(node)
            node = left[node]
        node = stack.pop()
        a.append(val[node])
        node = right[node]
    after = [0] * n
    for i in range(n - 1, -1, -1):
        joined = i + 1 < n and a[i + 1] == a[i] + 1
        after[i] = after[i + 1] if joined else a[i] + 1  # viz: run
    out = []
    for x in asks:
        i = bisect_left(a, x)
        out.append(after[i] if i < n and a[i] <= x + 1 else x)
    return out


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
    for i in range(1, n + 1):
        val[i], left[i], right[i] = map(int, data[3 * i - 2:3 * i + 1])
    q = int(data[3 * n + 1])
    print(*free_lockers(n, val, left, right, [int(x) for x in data[3 * n + 2:3 * n + 2 + q]]))


from bisect import bisect_left

main()
