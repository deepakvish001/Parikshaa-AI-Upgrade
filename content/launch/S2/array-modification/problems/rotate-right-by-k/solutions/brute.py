import sys

# Brute force: play the hours one by one (move the last song to the front), but only k % n
# of them, because after n hours the playlist is back where it started.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
a = data[2:2 + n]
for _ in range(k % n):
    last = a[n - 1]
    for i in range(n - 1, 0, -1):
        a[i] = a[i - 1]
    a[0] = last
print(" ".join(a))
