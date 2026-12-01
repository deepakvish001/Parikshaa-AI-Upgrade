import re
import sys

# Plainly correct, in a different way: find every integer in the text with a regular expression,
# add them up one by one, and find the maximum and then its first position in 2 separate passes.
nums = [int(t) for t in re.findall(r"-?\d+", sys.stdin.read())]
n = nums[0]
a = nums[1:1 + n]
total = 0
for v in a:
    total += v
best = a[0]
for v in a:
    if v > best:
        best = v
pos = 1
while a[pos - 1] != best:
    pos += 1
print(total)
print(best, pos)
