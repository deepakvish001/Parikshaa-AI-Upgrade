import sys

# Bug: greedy from the left. Each free stall pairs with the NEAREST free stall to its right that is
# at least d away. That uses up stalls the later small stalls needed: for 1 3 4 5 with d = 2 it
# pairs 1 with 3 and then 4 and 5 are too close, 1 pair instead of 2 (1-4 and 3-5).
data = sys.stdin.buffer.read().split()
n, d = int(data[0]), int(data[1])
x = sorted(int(v) for v in data[2:2 + n])
used = [False] * n
j = 0
count = 0
for i in range(n):
    if used[i]:
        continue
    j = max(j, i + 1)
    while j < n and (used[j] or x[j] - x[i] < d):
        j += 1
    if j < n:
        used[i] = used[j] = True
        count += 1
        j += 1
print(count)
