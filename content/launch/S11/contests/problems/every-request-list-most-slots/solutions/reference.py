import sys
from bisect import bisect_left

MOD = 998244353


def total_over_lists(requests):
    # Return the sum of the yields of all lists, modulo 998244353.
    order = sorted(requests, key=lambda q: q[1])
    ends = sorted(set(r for _, r in order))
    size = 1
    while size <= len(ends):
        size *= 2
    half = (MOD + 1) // 2
    total = [0] * (2 * size)
    lazy = [1] * (2 * size)
    total[1] = total[size] = 1
    node = size // 2
    while node > 1:
        total[node] = 1
        node //= 2

    def push(node):
        factor = lazy[node]
        if factor != 1:
            for child in (2 * node, 2 * node + 1):
                total[child] = total[child] * factor % MOD
                lazy[child] = lazy[child] * factor % MOD
            lazy[node] = 1

    answer = 0
    depth = size.bit_length() - 1
    for l, r in order:
        leaf = size + bisect_left(ends, l)
        taken = 0
        node = 1
        for shift in range(depth - 1, -1, -1):
            push(node)
            node = leaf >> shift
            if node & 1:
                left = node - 1
                taken += total[left]
                total[left] = total[left] * half % MOD
                lazy[left] = lazy[left] * half % MOD
        taken = (taken + total[leaf]) % MOD
        total[leaf] = total[leaf] * half % MOD
        node = leaf >> 1
        while node:
            total[node] = (total[2 * node] + total[2 * node + 1]) % MOD
            node >>= 1
        answer = (answer + taken) % MOD  # viz: take
        add = taken * half % MOD
        leaf = size + bisect_left(ends, r) + 1
        node = 1
        for shift in range(depth - 1, -1, -1):
            total[node] = (total[node] + add) % MOD
            push(node)
            node = leaf >> shift
        total[leaf] = (total[leaf] + add) % MOD
    return answer * pow(2, len(order) - 1, MOD) % MOD


def main():
    data = sys.stdin.read().split()
    values = [int(v) for v in data[1:]]
    print(total_over_lists(list(zip(values[::2], values[1::2]))))


main()
