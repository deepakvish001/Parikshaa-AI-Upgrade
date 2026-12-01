import sys

# Brute force straight from the rules: split the row into top-level boxes, and for each box
# find its matching close by counting, then recurse on the inside. Exact big integers, mod at the end.
sys.setrecursionlimit(10000)
MOD = 1_000_000_007


def value(s, lo, hi):
    # value of the row s[lo:hi]
    total = 0
    i = lo
    while i < hi:
        depth, j = 0, i
        while True:
            depth += 1 if s[j] == "(" else -1
            if depth == 0:
                break
            j += 1
        total += 1 if j == i + 1 else 2 * value(s, i + 1, j)
        i = j + 1
    return total


s = sys.stdin.read().split()[0]
print(value(s, 0, len(s)) % MOD)
