import sys

# Plainly correct: try every block a[l..r], keep a set of its ids, count the blocks with exactly k.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = data[2:2 + n]
ans = 0
for l in range(n):
    seen = set()
    for r in range(l, n):
        seen.add(a[r])
        if len(seen) == k:
            ans += 1
print(ans)
