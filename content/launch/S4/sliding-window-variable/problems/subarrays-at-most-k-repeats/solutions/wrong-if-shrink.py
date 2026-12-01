import sys

# Bug: shrinks with an if instead of a while. It drops only 1 bangle from the left, but when that
# bangle has another colour the new colour is still over k, and the window it counts is not neat.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
c = [int(x) for x in data[2:2 + n]]
cnt = {}
l = 0
total = 0
for r in range(n):
    x = c[r]
    cnt[x] = cnt.get(x, 0) + 1
    if cnt[x] > k:
        cnt[c[l]] -= 1
        l += 1
    total += r - l + 1
print(total)
