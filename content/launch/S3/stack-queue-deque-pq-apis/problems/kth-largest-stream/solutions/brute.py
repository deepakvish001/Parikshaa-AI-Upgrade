import sys

# Plainly correct: keep every score, sort them from high to low after each new one, and take
# the k-th. O(n^2 log n), fine for the small tests.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
seen = []
lines = []
for i in range(n):
    seen.append(int(data[2 + i]))
    lines.append(str(sorted(seen, reverse=True)[k - 1]) if len(seen) >= k else "-1")
print("\n".join(lines))
