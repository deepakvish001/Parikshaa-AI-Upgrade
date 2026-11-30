import sys

n = int(sys.stdin.read().split()[0])
steps = 0
while True:
    big = 0
    for d in range(9, -1, -1):
        c = 0
        m = n
        for i in range(4):
            if m % 10 == d:
                c += 1
            m //= 10
        for j in range(c):
            big = big * 10 + d
    small = 0
    for d in range(10):
        c = 0
        m = n
        for i in range(4):
            if m % 10 == d:
                c += 1
            m //= 10
        for j in range(c):
            small = small * 10 + d
    nxt = big - small
    if nxt == 6174:           # stops as soon as the next value is 6174, before counting that step
        break
    n = nxt
    steps += 1
print(steps)
