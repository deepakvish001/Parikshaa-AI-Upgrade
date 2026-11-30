import sys

# Plainly correct, no sorting at all: the k-th cheapest is the price v for which fewer than k
# prices are below v, and at least k prices are at most v. Check every price. O(n^2) per question.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
prices = [int(x) for x in data[2:2 + n]]
lines = []
for i in range(q):
    k = int(data[2 + n + i])
    for v in prices:
        below = sum(1 for p in prices if p < v)
        at_most = sum(1 for p in prices if p <= v)
        if below < k <= at_most:
            lines.append(str(v))
            break
print("\n".join(lines))
