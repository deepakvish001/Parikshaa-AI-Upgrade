import sys

data = list(map(int, sys.stdin.read().split()))
m, q = data[0], data[1]
x = 0
for k in data[2:2 + q]:
    x += k
    size = x if x >= 0 else -x
    whole = size // m
    rest = size - whole * m
    if x >= 0:
        lap, stop = whole, rest
    elif rest == 0:
        lap, stop = -whole, 0
    else:
        lap, stop = -whole - 1, m - rest
    ahead = 0
    if stop != 0:
        ahead = m - stop
    print(lap, stop, ahead)
