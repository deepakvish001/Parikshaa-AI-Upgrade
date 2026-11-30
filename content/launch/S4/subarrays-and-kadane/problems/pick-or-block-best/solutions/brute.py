import sys

# Plainly correct, for small n only (the brute groups keep n <= 16).
# (a) Try every non-empty set of rounds (a subsequence keeps the order, and the order does not
#     change a sum), and keep the largest total.
# (b) Try every block lo..hi of rounds in a row, add it from scratch, keep the largest total.
data = sys.stdin.read().split()
n = int(data[0])
v = [int(x) for x in data[1:1 + n]]
pick = None
for mask in range(1, 1 << n):
    total = sum(v[i] for i in range(n) if mask >> i & 1)
    if pick is None or total > pick:
        pick = total
block = None
for lo in range(n):
    for hi in range(lo, n):
        total = sum(v[lo:hi + 1])
        if block is None or total > block:
            block = total
print(pick, block)
