import sys

# Mistake: starts worst at 0 and resets the running total to 0 whenever it turns positive, as
# if an empty stretch were allowed. When every day is a profit, it prints 0 instead of the
# smallest day.
data = sys.stdin.buffer.read().split()
n = int(data[0])
worst, cur = 0, 0
for i in range(1, n + 1):
    cur += int(data[i])
    worst = min(worst, cur)
    if cur > 0:
        cur = 0
print(worst)
