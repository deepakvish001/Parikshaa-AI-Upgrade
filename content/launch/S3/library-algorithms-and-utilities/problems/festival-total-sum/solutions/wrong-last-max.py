import sys

# Bug: the loop uses >= instead of >, so on a tie it moves to the LATER position.
# In the first sample 3500 appears at positions 2 and 4; this prints 4 instead of 2.
data = sys.stdin.buffer.read().split()
n = int(data[0])
a = list(map(int, data[1:1 + n]))
best, pos = a[0], 1
for i in range(n):
    if a[i] >= best:
        best, pos = a[i], i + 1
sys.stdout.write(f"{sum(a)}\n{best} {pos}\n")
