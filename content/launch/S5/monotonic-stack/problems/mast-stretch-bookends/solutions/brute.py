import sys

# Every stretch l..r with a running maximum.
data = sys.stdin.read().split()
n = int(data[0])
h = [int(v) for v in data[1:1 + n]]
total = 0
for l in range(n):
    top = 0
    for r in range(l, n):
        top = max(top, h[r])
        if h[l] == top and h[r] == top:
            total += 1
print(total)
