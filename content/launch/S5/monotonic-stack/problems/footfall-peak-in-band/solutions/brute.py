import sys

# Every stretch l..r with a running maximum.
data = sys.stdin.read().split()
n, lo, hi = int(data[0]), int(data[1]), int(data[2])
f = [int(v) for v in data[3:3 + n]]
cnt = total = 0
for l in range(n):
    top = 0
    for r in range(l, n):
        top = max(top, f[r])
        if lo <= top <= hi:
            cnt += 1
            total += top
print(cnt, total)
