import sys

# Bug: the map starts empty instead of {0: 0}. The prefix index 0 is never stored, so a stretch
# that starts on day 1 (a whole prefix whose total is a multiple of k) is never found.
data = sys.stdin.buffer.read().split()
n, k = int(data[0]), int(data[1])
first = {}
pre = 0
best = 0
for i in range(1, n + 1):
    pre += int(data[1 + i])
    rem = pre % k
    if rem in first:
        best = max(best, i - first[rem])
    else:
        first[rem] = i
print(best)
