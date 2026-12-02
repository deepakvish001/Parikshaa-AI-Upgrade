import sys

# Mistake: forgets the "price never drops" rule and only checks the budget. On 2 3 3 1 4 6 with
# budget 10 it takes 2 3 3 1 (total 9) and prints 4 instead of 3.
data = sys.stdin.buffer.read().split()
n, b = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
l, total, best = 0, 0, 0
for r in range(n):
    total += p[r]
    while total > b:
        total -= p[l]
        l += 1
    best = max(best, r - l + 1)
print(best)
