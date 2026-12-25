import sys


def sum_squared_records(n, a):
    # a[i] is the voice level. Return the sum of r*r over all 2^n choices, mod 1000000007.
    mod = 1000000007
    rank = {v: i for i, v in enumerate(sorted(set(a)))}
    size = 1
    while size < len(rank):
        size *= 2
    count, total, square = [0] * (2 * size), [0] * (2 * size), [0] * (2 * size)
    mul = [1] * (2 * size)

    def times(node, f):
        count[node] = count[node] * f % mod
        total[node] = total[node] * f % mod
        square[node] = square[node] * f % mod
        mul[node] = mul[node] * f % mod

    for voice in a:
        leaf = rank[voice] + size
        c, s, q = 1, 0, 0
        for shift in range(size.bit_length() - 1, 0, -1):
            node = leaf >> shift
            f = mul[node]
            if f != 1:
                times(2 * node, f)
                times(2 * node + 1, f)
                mul[node] = 1
            child = leaf >> (shift - 1)
            if child & 1:
                left = child - 1
                c += count[left]
                s += total[left]
                q += square[left]
            else:
                times(child + 1, 2)
        count[leaf] = (2 * count[leaf] + c) % mod
        total[leaf] = (2 * total[leaf] + s + c) % mod
        square[leaf] = (2 * square[leaf] + q + 2 * s + c) % mod
        node = leaf >> 1
        while node:
            count[node] = (count[2 * node] + count[2 * node + 1]) % mod
            total[node] = (total[2 * node] + total[2 * node + 1]) % mod
            square[node] = (square[2 * node] + square[2 * node + 1]) % mod  # viz: up
            node >>= 1
    return square[1]


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(sum_squared_records(data[0], data[1:]))


main()
