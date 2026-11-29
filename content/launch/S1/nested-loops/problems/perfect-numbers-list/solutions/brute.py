# A different way to get every divisor sum: for each d, add d to all its
# multiples 2d, 3d, ... (a list of sums, like a sieve). Then keep x when sum[x] == x.
import sys

n = int(sys.stdin.read().split()[0])
sums = [0] * (n + 1)
for d in range(1, n // 2 + 1):
    for m in range(2 * d, n + 1, d):
        sums[m] += d
found = [str(x) for x in range(2, n + 1) if sums[x] == x]
print(" ".join(found) if found else "NONE")
