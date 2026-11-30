import sys

# Bug: forgets to check that need is a real price, 0..1000.
# need can be above 1000 (IndexError) or below 0, where Python's cnt[-1] quietly
# reads the last slot instead of failing.
data = sys.stdin.buffer.read().split()
n, t = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
cnt = [0] * 1001
total = 0
for j in range(n):
    for k in range(j + 1, n):
        need = t - a[j] - a[k]
        total += cnt[need]
    cnt[a[j]] += 1
print(total)
