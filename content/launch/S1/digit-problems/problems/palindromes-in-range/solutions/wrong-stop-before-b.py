import sys

data = sys.stdin.read().split()
a = int(data[0])
b = int(data[1])
count = 0
for i in range(a, b):           # stops at b - 1: the last token b is never checked
    t = i
    rev = 0
    while t > 0:
        rev = rev * 10 + t % 10
        t = t // 10
    if rev == i:
        count = count + 1
print(count)
