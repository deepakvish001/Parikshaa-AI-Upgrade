import sys

data = sys.stdin.read().split()
n = int(data[0])
at = 1
total = 0
for i in range(n):
    total += min(int(x) for x in data[at:at + i + 1])
    at += i + 1
print(total)
