import sys


def total_points(n, s):
    # s is 0-based. Return the sum of points modulo 1000000007.
    mod = 1000000007
    order = {speed: rank for rank, speed in enumerate(sorted(set(s)))}
    size = 1
    while size < len(order):
        size *= 2
    total = [0] * (2 * size)
    lazy = [1] * (2 * size)
    depth = size.bit_length() - 1

    for i, speed in enumerate(s):
        leaf = size + order[speed]
        below = 0
        for level in range(depth - 1, -1, -1):
            node = leaf >> (level + 1)
            left, right = 2 * node, 2 * node + 1
            factor = lazy[node]
            if factor != 1:
                total[left] = total[left] * factor % mod
                lazy[left] = lazy[left] * factor % mod
                total[right] = total[right] * factor % mod
                lazy[right] = lazy[right] * factor % mod
                lazy[node] = 1
            if leaf >> level & 1:
                below += total[left]
            else:
                total[right] = total[right] * 2 % mod
                lazy[right] = lazy[right] * 2 % mod
        total[leaf] = (2 * total[leaf] + speed * (1 + below)) % mod  # viz: add
        node = leaf >> 1
        while node:
            total[node] = (total[2 * node] + total[2 * node + 1]) % mod
            node >>= 1
    return total[1]  # viz: end


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    s = [int(x) for x in data[1:n + 1]]
    print(total_points(n, s))


main()
