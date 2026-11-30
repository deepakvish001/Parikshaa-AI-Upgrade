import sys

# Bug: lets the 2 blocks share a day. It joins "best block inside days 0..i" with "best block
# inside days i..n-1", so day i can be counted by both clubs; a single big day is counted twice.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
right = [0] * n
run = 0
for i in range(n - 1, -1, -1):
    run = a[i] + max(run, 0)
    right[i] = run if i == n - 1 else max(right[i + 1], run)
cur = 0
left_best = None
ans = None
for i in range(n):
    cur = a[i] + max(cur, 0)
    left_best = cur if left_best is None else max(left_best, cur)
    total = left_best + right[i]
    ans = total if ans is None else max(ans, total)
print(ans)
