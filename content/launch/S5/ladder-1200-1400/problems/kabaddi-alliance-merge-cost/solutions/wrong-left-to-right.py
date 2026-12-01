import sys

# Bug: always merges the alliance so far with the next team, from left to right. That is one valid
# plan, but not the cheapest: a strong team on the left makes every later match expensive.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(v) for v in data[1:1 + n]]
total = 0
best = a[0]
for x in a[1:]:
    total += best * x
    best = max(best, x)
print(total)
