import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

n, c, d, lo, hi = A[1], A[2], A[3], A[4], A[5]
def name(i):
    s = ""
    while True:
        s = chr(97 + i % 26) + s
        i //= 26
        if i == 0:
            return s
counters = [name(i * 11 + 2) for i in range(c)]
dishes = [name(i * 5 + 1) for i in range(d)]
left = 60000
print(n)
for i in range(n):
    m = min(left, rng.randint(lo, hi))
    left -= m
    who = counters[i % c] if c >= n else rng.choice(counters)
    print(who, m, *[rng.choice(dishes) for _ in range(m)])
