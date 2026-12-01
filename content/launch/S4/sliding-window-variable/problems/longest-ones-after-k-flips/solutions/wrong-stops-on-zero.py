import sys

# Mistake: to drop a 0 it walks l over the 1s and lowers the count when it reaches a 0, but it
# never steps past that 0. The window keeps a 0 it no longer counts, so it grows too long.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
s = data[2].decode()
best = 0
zeros = 0
l = 0
for r in range(n):
    if s[r] == "0":
        zeros += 1
    while zeros > k:
        if s[l] == "0":
            zeros -= 1
        else:
            l += 1
    best = max(best, r - l + 1)
print(best)
