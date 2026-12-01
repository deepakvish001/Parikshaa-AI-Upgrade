import sys

# Mistake: greedy. Each turn it takes the bigger of the 2 end cards. A small card can hide a big
# one behind it, and greedy never looks past the ends.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
p = [int(x) for x in data[2:2 + n]]
l, r = 0, n - 1
s = 0
for _ in range(k):
    if p[l] >= p[r]:
        s += p[l]
        l += 1
    else:
        s += p[r]
        r -= 1
print(s)
