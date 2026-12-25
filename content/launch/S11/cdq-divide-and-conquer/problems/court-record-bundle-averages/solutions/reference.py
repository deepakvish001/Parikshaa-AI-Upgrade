import sys


def count_bundles(x, y, K, P, Q):
    # x[i], y[i]: pages and waiting days of file i. Return the number of good bundles.
    n = len(x)
    pre_a = [0] * (n + 1)
    pre_b = [0] * (n + 1)
    for i in range(n):
        pre_a[i + 1] = pre_a[i] + x[i] - P
        pre_b[i + 1] = pre_b[i] + y[i] - Q
    rank = {value: r for r, value in enumerate(sorted(set(pre_b)), 1)}
    top = len(rank)
    keys = []
    spot = []
    for r in range(K, n + 1):
        keys.append(2 * pre_a[r - K])
        spot.append(rank[pre_b[r - K]])
        keys.append(2 * pre_a[r] + 1)
        spot.append(rank[pre_b[r]])
    m = len(keys)
    tree = [0] * (top + 1)
    order = list(range(m))
    total = 0
    width = 1
    while width < m:
        for lo in range(0, m - width, 2 * width):
            mid, hi = lo + width, min(lo + 2 * width, m)
            left = order[lo:mid]
            i = 0
            used = []
            for j in order[mid:hi]:
                key = keys[j]
                if not key & 1:
                    continue
                while i < width and keys[left[i]] < key:
                    t = left[i]
                    i += 1
                    if keys[t] & 1:
                        continue
                    k = spot[t]
                    used.append(k)
                    while k <= top:
                        tree[k] += 1
                        k += k & -k
                k = spot[j]
                s = 0
                while k:
                    s += tree[k]
                    k &= k - 1
                total += s  # viz: ask
            for k in used:
                while k <= top and tree[k]:
                    tree[k] = 0
                    k += k & -k
            order[lo:hi] = sorted(order[lo:hi], key=keys.__getitem__)
        width *= 2
    return total


def main():
    data = list(map(int, sys.stdin.buffer.read().split()))
    n, K, P, Q = data[:4]
    print(count_bundles(data[4::2], data[5::2], K, P, Q))


main()
