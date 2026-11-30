import sys

n = int(sys.stdin.read().split()[0])
count = 0
for x in range(1, n + 1):
    m = x
    s = 0
    p = 1
    while m > 0:
        d = m % 10
        s += d
        if d != 0:           # skips 0 digits, as if they were a factor of 1: 10, 20, 202 ... wrongly count
            p *= d
        m //= 10
    if s == p:
        count += 1
print(count)
