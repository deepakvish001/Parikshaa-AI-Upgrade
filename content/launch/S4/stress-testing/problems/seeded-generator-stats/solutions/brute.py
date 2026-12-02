import sys

# Plainly correct: write the generator out step by step, keep every value in a list, and let
# Python's min, max and sum (exact big integers) do the rest.
n, A, C, x, lo, hi = map(int, sys.stdin.read().split())
M = 2 ** 31 - 1
values = []
for _ in range(n):
    x = (A * x + C) % M
    values.append(lo + x % (hi - lo + 1))
print(min(values), max(values), sum(values))
