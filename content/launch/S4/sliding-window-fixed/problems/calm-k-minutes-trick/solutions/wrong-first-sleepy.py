import sys

# Mistake: drinks the chai at the first sleepy minute, as if the earliest rescue were the best one.
# It never compares the other windows.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
c = [int(x) for x in data[2:2 + n]]
t = [int(x) for x in data[2 + n:2 + 2 * n]]
base = sum(c[i] for i in range(n) if t[i] == 0)
start = 0
for i in range(n):
    if t[i] == 1:
        start = i
        break
start = min(start, n - k)  # keep the window inside the day
gain = sum(c[i] for i in range(start, start + k) if t[i] == 1)
print(base + gain)
