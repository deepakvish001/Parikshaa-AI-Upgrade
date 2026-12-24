import sys

data = list(map(int, sys.stdin.read().split()))
n, d, w = data[0], data[1], data[2]
a = data[3:]
limit = max(a)
while True:
    days, today = 1, 0
    for x in a:
        if today + x > limit:
            days += 1
            today = w
            if today + x > limit:
                days = d + 1
                break
        today += x
    if days <= d:
        break
    limit += 1
print(limit)
