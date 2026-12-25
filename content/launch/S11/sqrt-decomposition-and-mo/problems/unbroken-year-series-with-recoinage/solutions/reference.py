import sys


B = 64


def series_counts(year, events):
    # events: (1, i, x) or (2, l, r). Return the answers of type 2.
    # A set of years is kept as the bits of one big integer, one mask per block of trays.
    year = year[:]
    n = len(year)
    size = 1
    while size * B < n:
        size *= 2
    zero = bytes(12501)

    def mask(a, b):
        bits = bytearray(zero)
        for y in year[a:b]:
            bits[y >> 3] |= 1 << (y & 7)
        return int.from_bytes(bits, "little")

    tree = [0] * (2 * size)
    for block in range(size):
        tree[size + block] = mask(block * B, block * B + B)
    for node in range(size - 1, 0, -1):
        tree[node] = tree[2 * node] | tree[2 * node + 1]
    out = []
    for kind, a, b in events:
        if kind == 1:
            year[a - 1] = b
            node = size + (a - 1) // B
            start = (a - 1) // B * B
            tree[node] = mask(start, start + B)
            node //= 2
            while node:
                tree[node] = tree[2 * node] | tree[2 * node + 1]
                node //= 2
            continue
        a -= 1
        first, last = (a + B - 1) // B, b // B
        if first >= last:
            seen = mask(a, b)
        else:
            seen = mask(a, first * B) | mask(last * B, b)
            lo, hi = first + size, last + size
            while lo < hi:
                if lo & 1:
                    seen |= tree[lo]
                    lo += 1
                if hi & 1:
                    hi -= 1
                    seen |= tree[hi]
                lo //= 2
                hi //= 2
        series = (seen & ~(seen << 1)).bit_count()
        out.append(series)  # viz: ask
    return out


def main():
    data = iter(map(int, sys.stdin.read().split()))
    n, q = next(data), next(data)
    year = [next(data) for _ in range(n)]
    events = [(next(data), next(data), next(data)) for _ in range(q)]
    print(*series_counts(year, events), sep="\n")


main()
