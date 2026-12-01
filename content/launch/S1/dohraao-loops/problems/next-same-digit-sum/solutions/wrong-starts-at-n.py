import sys

n = int(sys.stdin.read().split()[0])
target = 0
x = n
while x > 0:
    target += x % 10
    x //= 10
m = n                         # starts at n itself: n has its own digit sum, so it is found at once
while True:
    s = 0
    x = m
    while x > 0:
        s += x % 10
        x //= 10
    if s == target:
        break
    m += 1
print(m)
