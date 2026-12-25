import sys


def one_box_blocks(n, a, b, key):
    # key[0..n-1]. Return the number of blocks that open exactly one of the boxes a and b.
    basis = [0] * 30
    seen = [0] * 30
    cancel = 0
    total = 0
    for r in range(1, n + 1):
        x, where = key[r - 1], r
        while x:
            h = x.bit_length() - 1
            if not basis[h]:
                basis[h], seen[h] = x, where
                break
            if seen[h] < where:
                basis[h], x = x, basis[h]
                seen[h], where = where, seen[h]
            x ^= basis[h]
        if not x:
            cancel = max(cancel, where)
        ends = []
        for code in (a, b):
            left = r if code else cancel
            while code:
                h = code.bit_length() - 1
                if not basis[h]:
                    left = 0
                    break
                code ^= basis[h]
                left = min(left, seen[h])
            ends.append(left)
        total += abs(ends[0] - ends[1])  # viz: clerk
    return total


def main():
    d = list(map(int, sys.stdin.read().split()))
    print(one_box_blocks(d[0], d[1], d[2], d[3:]))


main()
