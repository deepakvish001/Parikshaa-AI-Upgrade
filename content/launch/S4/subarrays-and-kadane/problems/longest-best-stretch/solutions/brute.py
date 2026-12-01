import sys

# Plainly correct: try every block lo..hi with a running total, keep the largest total, and on
# an equal total keep the longer block.
data = sys.stdin.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]
best, best_len = None, 0
for lo in range(n):
    total = 0
    for hi in range(lo, n):
        total += p[hi]
        length = hi - lo + 1
        if best is None or total > best or (total == best and length > best_len):
            best, best_len = total, length
print(best, best_len)
