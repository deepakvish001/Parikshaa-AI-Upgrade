import sys

# Plainly correct: try every split point k (the first club ends by day k, the second starts after
# it), and on each side try every block l..r with a running sum. O(n^3), fine for small tests.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]


def best_block(lo, hi):
    best = None
    for l in range(lo, hi + 1):
        s = 0
        for r in range(l, hi + 1):
            s += a[r]
            if best is None or s > best:
                best = s
    return best


ans = None
for k in range(n - 1):
    total = best_block(0, k) + best_block(k + 1, n - 1)
    if ans is None or total > ans:
        ans = total
print(ans)
