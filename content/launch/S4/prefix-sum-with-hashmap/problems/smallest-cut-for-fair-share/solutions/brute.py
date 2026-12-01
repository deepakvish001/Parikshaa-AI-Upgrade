import sys

# Plainly correct: try every stretch l..r that is not the whole array, and keep the shortest one
# whose removal leaves a total divisible by p.
data = sys.stdin.buffer.read().split()
n, p = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
pre = [0] * (n + 1)
for i in range(n):
    pre[i + 1] = pre[i] + a[i]
total = pre[n]
if total % p == 0:
    print(0)
else:
    best = -1
    for l in range(n):
        for r in range(l, n):
            length = r - l + 1
            if length == n:
                continue
            if (total - (pre[r + 1] - pre[l])) % p == 0 and (best == -1 or length < best):
                best = length
    print(best)
