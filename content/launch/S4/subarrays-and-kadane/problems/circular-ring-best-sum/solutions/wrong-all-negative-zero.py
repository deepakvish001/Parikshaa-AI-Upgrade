import sys

# Bug: always prints max(best straight block, total - worst straight block). When every shop
# loses, the worst straight block is the whole ring, so total - worst = 0: the empty block.
# It prints 0 instead of the smallest loss.
data = sys.stdin.buffer.read().split()
n = int(data[0])
v = [int(x) for x in data[1:1 + n]]
total = v[0]
hi = lo = best_hi = best_lo = v[0]
for i in range(1, n):
    hi = max(v[i], hi + v[i])
    lo = min(v[i], lo + v[i])
    best_hi = max(best_hi, hi)
    best_lo = min(best_lo, lo)
    total += v[i]
print(max(best_hi, total - best_lo))
