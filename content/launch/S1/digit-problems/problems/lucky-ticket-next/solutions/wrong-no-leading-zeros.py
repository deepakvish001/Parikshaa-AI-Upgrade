import sys

data = sys.stdin.read().split()
n = int(data[0])
m = n
found = False
while not found:
    left = m // 1000
    right = m % 1000
    sl = 0
    t = left
    while t > 0:
        sl = sl + t % 10
        t = t // 10
    sr = 0
    t = right
    while t > 0:
        sr = sr + t % 10
        t = t // 10
    if sl == sr:
        found = True
    else:
        m = m + 1
print(m)                        # prints 1001 for ticket 001001: the leading zeros are lost
