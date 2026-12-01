import sys

# Mistake: writes first[pre] = i on every day, so the map keeps the LAST index of each total.
# The stretch then starts as late as possible, and the longest zero stretch is missed.
data = sys.stdin.buffer.read().split()
n = int(data[0])
first = {0: -1}
pre = 0
best = 0
for i in range(n):
    pre += int(data[1 + i])
    if pre in first:
        best = max(best, i - first[pre])
    first[pre] = i
print(best)
