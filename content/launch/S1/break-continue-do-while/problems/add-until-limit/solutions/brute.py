# Reads every size, with no break. A flag "stopped" turns on at the first video that does not fit,
# and after that nothing more is added. It always does n rounds.
import sys

data = sys.stdin.read().split()
L, n = int(data[0]), int(data[1])
count = 0
total = 0
stopped = False
for i in range(n):
    x = int(data[2 + i])
    if not stopped and total + x > L:
        stopped = True
    if not stopped:
        total += x
        count += 1
print(count, total)
