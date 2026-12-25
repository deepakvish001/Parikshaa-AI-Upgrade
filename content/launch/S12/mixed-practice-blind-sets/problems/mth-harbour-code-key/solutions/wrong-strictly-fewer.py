import sys


def mth_key(a, k, m):
    # Return the m-th smallest key with at most k falls, or -1.
    cost = [[0, 0] for _ in range(30)]
    for i, (p, q) in enumerate(zip(a, a[1:])):
        if p != q:
            h = (p ^ q).bit_length() - 1
            cost[h][0 if p > q else 1] += 1  # viz: pair
    k = min(k, len(a)) - 1
    if k < 0:
        return -1
    ways = [[1] * (k + 1)]
    for c0, c1 in cost:
        row = [0] * (k + 1)
        below = ways[-1]
        if c0 <= k:
            row[c0:] = below[:k + 1 - c0]
        if c1 <= k:
            row[c1:] = [u + v for u, v in zip(row[c1:], below[:k + 1 - c1])]
        ways.append(row)
    if ways[30][k] < m:
        return -1
    x = 0
    for h in range(29, -1, -1):
        c0, c1 = cost[h]
        zero = ways[h][k - c0] if k >= c0 else 0
        if m > zero:
            m -= zero
            k -= c1
            x |= 1 << h  # viz: one
        else:
            k -= c0
    return x


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    print(mth_key(data[3:], data[1], data[2]))


main()
