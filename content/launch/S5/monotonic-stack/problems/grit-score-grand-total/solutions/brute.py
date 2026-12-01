import sys

# Every stretch l..r with a running minimum and sum; Python integers are exact, reduce at the end.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
total = 0
for l in range(n):
    low, s = a[l], 0
    for r in range(l, n):
        low = min(low, a[r])
        s += a[r]
        total += low * s
print(total % (10**9 + 7))
