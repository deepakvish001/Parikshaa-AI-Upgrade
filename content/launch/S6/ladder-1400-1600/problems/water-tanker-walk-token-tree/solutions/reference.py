import sys


def total_walk(n, a):
    # a[0..n-1] are the tokens in arrival order. Return the total steps.
    order = sorted(range(n), key=a.__getitem__)
    rank = [0] * n
    for r, i in enumerate(order):
        rank[i] = r
    before = list(range(-1, n - 1))
    after = list(range(1, n + 1))
    near = [(-1, n)] * n
    for i in range(n - 1, -1, -1):
        r = rank[i]
        low, high = before[r], after[r]
        near[i] = (low, high)
        if low >= 0:
            after[low] = high
        if high < n:
            before[high] = low
    size = 1
    while size < n:
        size *= 2
    far = n + 1
    seg = [far] * (2 * size)
    depth = [0] * (n + 1)
    total = 0
    for i in range(n):
        r = rank[i]
        low, high = near[i]
        above = max(depth[low] if low >= 0 else 0, depth[high] if high < n else 0)
        depth[r] = above + 1
        node = size + r
        while node and seg[node] > depth[r]:
            seg[node] = depth[r]
            node //= 2
        if i:
            last = rank[i - 1]
            left, right = size + min(r, last), size + max(r, last) + 1
            top = far
            while left < right:
                if left & 1:
                    top = min(top, seg[left])
                    left += 1
                if right & 1:
                    right -= 1
                    top = min(top, seg[right])
                left //= 2
                right //= 2
            total += depth[r] + depth[last] - 2 * top  # viz: walk
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(total_walk(data[0], data[1:]))


main()
