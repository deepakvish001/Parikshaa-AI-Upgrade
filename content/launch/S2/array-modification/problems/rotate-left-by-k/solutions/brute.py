import sys

# Brute force: play the days one by one (rotate left by 1), but only k % n of them,
# because after n days the list is back where it started.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = data[2:2 + n]
for _ in range(k % n):
    first = a[0]
    for i in range(n - 1):
        a[i] = a[i + 1]
    a[n - 1] = first
print(" ".join(a))
