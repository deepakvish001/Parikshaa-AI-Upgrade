import sys

# Mistake: treats "never in debt" as the rule, so a balance of 0 is allowed. It prints -low,
# which is 1 too small, and 0 when the running total never goes below 0.
data = sys.stdin.buffer.read().split()
n = int(data[0])
pre = 0
low = 0
for i in range(n):
    pre += int(data[1 + i])
    low = min(low, pre)
print(-low)
