import sys

# Bug: the map starts empty. The running total 0 "before trip 1" is never stored, so every stretch
# that starts at trip 1 is missed.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
seen = {}
total = 0
ans = 0
for i in range(n):
    total += int(data[2 + i]) - k
    ans += seen.get(total, 0)
    seen[total] = seen.get(total, 0) + 1
print(ans)
