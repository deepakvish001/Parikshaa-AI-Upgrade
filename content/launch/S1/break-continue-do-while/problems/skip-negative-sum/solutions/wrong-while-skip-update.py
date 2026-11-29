import sys

data = sys.stdin.read().split()
n = int(data[0])
total = 0
count = 0
i = 0
while i < n:
    x = int(data[1 + i])
    if x < 0:
        continue          # jumps back to the test, but i += 1 below is skipped: i never moves again
    total += x
    count += 1
    i += 1
print(total, count)
