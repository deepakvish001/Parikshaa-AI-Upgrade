import sys

data = sys.stdin.read().split()
n = int(data[0])
total = 0
for i in range(1, n + 1):
    x = int(data[i])
    print(total)       # prints before adding: every line is one hour late, and the first line is 0
    total += x
