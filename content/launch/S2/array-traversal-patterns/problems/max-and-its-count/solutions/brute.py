import sys

# Brute force: two walks. The first finds the biggest value; the second counts how often it appears.
data = sys.stdin.read().split()
n = int(data[0])
days = [int(x) for x in data[1:1 + n]]
biggest = max(days)
times = 0
for x in days:
    if x == biggest:
        times += 1
print(biggest, times)
