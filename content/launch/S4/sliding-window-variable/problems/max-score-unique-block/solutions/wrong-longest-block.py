import sys

# Bug: answers the familiar question instead of this one. It finds the longest block with no repeated
# value and prints that block's total, but a shorter block of large values can have a larger total.
data = sys.stdin.buffer.read().split()
n = int(data[0])
p = [int(x) for x in data[1:1 + n]]
seen = set()
l = 0
s = 0
best_len = 0
best_sum = 0
for r in range(n):
    x = p[r]
    while x in seen:
        seen.remove(p[l])
        s -= p[l]
        l += 1
    seen.add(x)
    s += x
    if r - l + 1 > best_len:
        best_len = r - l + 1
        best_sum = s
print(best_sum)
