import sys

data = sys.stdin.read().split()
a = int(data[0])
b = int(data[1])
best_x = a
best_s = -1
for x in range(a, b):        # off by one: range(a, b) stops at b - 1, so b itself is never tried
    v = x
    s = 0
    while v != 1:
        if v % 2 == 0:
            v //= 2
        else:
            v = 3 * v + 1
        s += 1
    if s > best_s:
        best_x = x
        best_s = s
print(best_x, best_s)
