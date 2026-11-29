import sys

data = sys.stdin.read().split()
n = int(data[0])
for day in range(1, n + 1):
    x = int(data[day])
    if x < 0:
        print(day)
        break
print(-1)             # meant for "no loss", but this line runs every time
