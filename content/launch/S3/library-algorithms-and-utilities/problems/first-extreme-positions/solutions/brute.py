import sys

# Plainly correct: for each question, find the lowest and highest values of days l..r, then
# the smallest day with the lowest value and the largest day with the highest value.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [0] + [int(v) for v in data[2:2 + n]]
lines = []
for j in range(q):
    l, r = int(data[2 + n + 2 * j]), int(data[3 + n + 2 * j])
    days = range(l, r + 1)
    low = min(a[d] for d in days)
    high = max(a[d] for d in days)
    first = min(d for d in days if a[d] == low)
    last = max(d for d in days if a[d] == high)
    lines.append(f"{first} {last}")
print("\n".join(lines))
