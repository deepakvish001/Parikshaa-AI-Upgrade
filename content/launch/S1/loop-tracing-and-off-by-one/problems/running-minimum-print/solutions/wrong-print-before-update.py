import sys

data = sys.stdin.read().split()
n = int(data[0])
low = int(data[1])
for i in range(1, n + 1):
    x = int(data[i])
    print(low)            # prints before the new value is used: one round behind
    if x < low:
        low = x
