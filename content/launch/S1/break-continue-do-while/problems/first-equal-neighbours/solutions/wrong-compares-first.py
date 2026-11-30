import sys

data = sys.stdin.read().split()
n = int(data[0])
first = int(data[1])
ans = -1
for i in range(2, n + 1):
    x = int(data[i])
    if x == first:           # compares with day 1 every time, not with the day before
        ans = i
        break
print(ans if ans != -1 else "NONE")
