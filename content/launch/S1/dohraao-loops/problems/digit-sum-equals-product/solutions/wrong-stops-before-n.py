import sys

n = int(sys.stdin.read().split()[0])
count = 0
for x in range(1, n):        # off by one: range(1, n) stops at n - 1, so n itself is never checked
    m = x
    s = 0
    p = 1
    while m > 0:
        d = m % 10
        s += d
        p *= d
        m //= 10
    if s == p:
        count += 1
print(count)
