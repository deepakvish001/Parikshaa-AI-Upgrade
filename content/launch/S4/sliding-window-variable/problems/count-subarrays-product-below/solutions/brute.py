import sys

# Plainly correct: for every start l, multiply the cards l, l + 1, ... one by one. All cards
# are at least 1, so the product never goes down: once it reaches K, every longer block
# from l also fails, and we stop.
data = sys.stdin.read().split()
n, K = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
count = 0
for l in range(n):
    prod = 1
    for r in range(l, n):
        prod *= a[r]
        if prod >= K:
            break
        count += 1
print(count)
