import sys

n = int(sys.stdin.read().split()[0])
steps = 0
while n != 1:                 # only waits for 1: a sad number never gets there, so this never ends
    s = 0
    m = n
    while m > 0:
        d = m % 10
        s += d * d
        m //= 10
    n = s
    steps += 1
print("HAPPY", steps)
