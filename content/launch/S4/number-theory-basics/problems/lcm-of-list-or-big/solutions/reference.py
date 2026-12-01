import sys
from math import gcd

LIMIT = 10**18


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    a = [int(x) for x in data[1:1 + n]]
    cur = 1  # the lcm of the periods read so far
    big = False
    for i in range(n):
        x = a[i]
        g = gcd(cur, x)
        step = x // g  # viz: step
        # lcm(cur, x) = cur / g * x = cur * step. It passes 10^18 exactly when cur > LIMIT // step.
        if cur > LIMIT // step:
            big = True
            break  # the lcm never shrinks, so the answer is BIG
        cur = cur * step  # viz: grow
    sys.stdout.write("BIG\n" if big else f"{cur}\n")


main()
