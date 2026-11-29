import sys

data = sys.stdin.read().split()
n = int(data[0])
high = 0
low = 1000000001
for i in range(1, n + 1):
    p = int(data[i])
    if p > high:
        high = p
    if p < low:
        low = p
print(high - low)      # highest minus lowest, even when the lowest day comes after the highest day
