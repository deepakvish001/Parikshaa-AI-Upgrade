import sys

# Bug: runs the shortest job first and ignores the weights. That is optimal only when every
# weight is the same.
MOD = 10**9 + 7
data = sys.stdin.buffer.read().split()
n = int(data[0])
jobs = sorted((int(data[1 + 2 * i]), int(data[2 + 2 * i])) for i in range(n))
clock = total = 0
for t, w in jobs:
    clock += t
    total += w * clock
print(total % MOD)
