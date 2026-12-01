import sys

# Bug: moves the finger at the TALLER pole. The shorter pole still limits every area it is in,
# so keeping it and throwing away the taller one skips the pairs that could be better.
data = sys.stdin.buffer.read().split()
n = int(data[0])
h = [int(x) for x in data[1:1 + n]]
l, r = 0, n - 1
best = 0
while l < r:
    best = max(best, (r - l) * min(h[l], h[r]))
    if h[l] > h[r]:
        l += 1
    else:
        r -= 1
print(best)
