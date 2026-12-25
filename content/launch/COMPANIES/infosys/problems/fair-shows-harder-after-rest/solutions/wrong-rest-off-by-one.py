import sys


def max_coins(n, L, H, G, d, c):
    # d and c are lists of length n. Return the largest total of coins.
    keys = sorted(set(d))
    size = 1
    while size < len(keys):
        size *= 2
    tree = [0] * (2 * size)
    best = [0] * n
    for i in range(n):
        j = i - G if G else i - 1
        if j >= 0:
            node = bisect_left(keys, d[j]) + size
            while node and tree[node] < best[j]:
                tree[node] = best[j]
                node //= 2
        lo = bisect_left(keys, d[i] - H) + size
        hi = bisect_right(keys, d[i] - L) + size
        top = 0
        while lo < hi:
            if lo & 1:
                if tree[lo] > top:
                    top = tree[lo]
                lo += 1
            if hi & 1:
                hi -= 1
                if tree[hi] > top:
                    top = tree[hi]
            lo //= 2
            hi //= 2
        best[i] = top + c[i]  # viz: show
    return max(best)


def main():
    data = sys.stdin.read().split()
    n, L, H, G = (int(x) for x in data[:4])
    d = [int(x) for x in data[4::2]]
    c = [int(x) for x in data[5::2]]
    print(max_coins(n, L, H, G, d, c))


from bisect import bisect_left, bisect_right

main()
