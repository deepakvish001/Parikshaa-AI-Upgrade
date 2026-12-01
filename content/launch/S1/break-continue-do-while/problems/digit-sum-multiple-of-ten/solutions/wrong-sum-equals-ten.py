import sys

n = int(sys.stdin.read().split()[0])
m = n
while True:
    t = m
    s = 0
    while t > 0:
        s += t % 10
        t //= 10
    if s == 10:          # only 10 counts; 20, 30, 40 ... are missed
        break
    m += 1
print(m)
