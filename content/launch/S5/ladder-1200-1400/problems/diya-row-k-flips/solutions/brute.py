import sys

# Every set of block starts is tried (each block is pressed 0 or 1 times; pressing twice cancels).
# Only for small n. Then the smallest set that lights every diya wins.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
s = [int(c) for c in data[2]]
m = n - k + 1
best = -1
for mask in range(1 << m):
    cnt = bin(mask).count("1")
    if best != -1 and cnt >= best:
        continue
    cur = s[:]
    for j in range(m):
        if mask >> j & 1:
            for x in range(j, j + k):
                cur[x] ^= 1
    if all(cur):
        best = cnt
print(best)
