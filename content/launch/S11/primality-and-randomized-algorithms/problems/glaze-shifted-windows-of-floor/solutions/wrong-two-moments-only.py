import sys
import random

TOP = 1000000
P1, P2 = 1000000007, 998244353


def powers(base, mod):
    out = [1] * (TOP + 1)
    for i in range(1, TOP + 1):
        out[i] = out[i - 1] * base % mod
    return out


def count_shifted(pattern, row):
    # Count the parts of row that equal the pattern, in any order, after one common shift.
    m, n = len(pattern), len(row)
    if n < m:
        return 0
    one = powers(random.randrange(2, P1 - 1), P1)
    two = powers(random.randrange(2, P2 - 1), P2)
    want = sum(pattern)
    square = sum(c * c for c in pattern)
    q = sum(c * c for c in row[:m])
    ha = sum(one[c] for c in pattern) % P1
    hb = sum(two[c] for c in pattern) % P2
    s = sum(row[:m])
    wa = sum(one[c] for c in row[:m]) % P1
    wb = sum(two[c] for c in row[:m]) % P2
    total = 0
    for start in range(n - m + 1):
        if start:
            new, old = row[start + m - 1], row[start - 1]
            s += new - old
            q += new * new - old * old
            wa = (wa + one[new] - one[old]) % P1
            wb = (wb + two[new] - two[old]) % P2
        d, rest = divmod(s - want, m)
        up, down = max(d, 0), max(-d, 0)
        same = rest == 0 and q == square + 2 * d * want + m * d * d
        total += same  # viz: part
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    m = data[0]
    print(count_shifted(data[2:2 + m], data[2 + m:]))


main()
