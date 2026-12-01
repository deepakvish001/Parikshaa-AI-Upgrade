import sys

# Slow: every stretch, with a running max and min from each start. Correct, but O(n^2):
# about 5 * 10^9 stretches for n = 10^5.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = 0
for l in range(n):
    hi = lo = a[l]
    for r in range(l, n):
        x = a[r]
        if x > hi:
            hi = x
        elif x < lo:
            lo = x
        total += hi - lo
print(total % (10**9 + 7))
