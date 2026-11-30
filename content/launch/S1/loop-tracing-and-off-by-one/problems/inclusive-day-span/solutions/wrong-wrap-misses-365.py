import sys

data = sys.stdin.read().split()
d1 = int(data[0])
d2 = int(data[1])
count = 0
if d2 >= d1:
    for d in range(d1, d2 + 1):
        count = count + 1
else:
    # range(d1, 365) stops at 364: day 365 is lost, the same as 365 - d1 + d2
    for d in range(d1, 365):
        count = count + 1
    for d in range(1, d2 + 1):
        count = count + 1
print(count)
