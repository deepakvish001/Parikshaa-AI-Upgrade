import sys

# Slow: the brute force on every test. It walks all 2^n sets of items; with n = 25 that is
# 33,554,432 sets, far too many for 3 seconds, even though it prints the right answer.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
seen = set()
for mask in range(1 << n):
    total = 0
    m = mask
    i = 0
    while m:
        if m & 1:
            total += a[i]
        m >>= 1
        i += 1
    if total == k:
        seen.add(tuple(sorted(a[j] for j in range(n) if mask >> j & 1)))
lines = [" ".join(map(str, b)) for b in sorted(seen)]
lines.append(str(len(seen)))
print("\n".join(lines))
