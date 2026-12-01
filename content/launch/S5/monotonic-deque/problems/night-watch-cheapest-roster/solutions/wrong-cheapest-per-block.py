# Greedy that feels right: cut the nights into blocks of k and hire the cheapest guard in each block.
# bug: two guards from neighbouring blocks can be up to 2k - 1 nights apart, so some k nights in a row
# have no guard; the total is often too small (and sometimes too big).
import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
c = [int(v) for v in data[2:2 + n]]
total = 0
for start in range(0, n, k):
    total += min(c[start:start + k])
print(total)
