# Reads every day, with no break. A flag "found" makes sure only the first loss is saved.
# It always does n rounds, even when the answer is day 1.
import sys

data = sys.stdin.read().split()
n = int(data[0])
pos = -1
found = False
for day in range(1, n + 1):
    x = int(data[day])
    if x < 0 and not found:
        pos = day
        found = True
print(pos)
