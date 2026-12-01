import sys

# Mistake: uses < instead of <=, so a pair that costs exactly the budget is not counted.
data = sys.stdin.buffer.read().split()
n, x = int(data[0]), int(data[1])
a = sorted(int(v) for v in data[2:2 + n])
l, r = 0, n - 1
count = 0
while l < r:
    if a[l] + a[r] < x:
        count += r - l
        l += 1
    else:
        r -= 1
print(count)
