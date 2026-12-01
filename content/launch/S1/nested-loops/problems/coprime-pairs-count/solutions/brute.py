# Counts in a different way: for each bigger gear j, the number of smaller gears i < j that share no
# divisor with j is phi(j) (Euler's totient). phi(j) comes from the prime factors of j, found by trial
# division: for each prime p of j, multiply by (1 - 1/p). The answer is phi(2) + phi(3) + ... + phi(n).
import sys

n = int(sys.stdin.read().split()[0])
total = 0
for j in range(2, n + 1):
    phi = j
    m = j
    p = 2
    while p * p <= m:
        if m % p == 0:
            while m % p == 0:
                m //= p
            phi -= phi // p
        p += 1
    if m > 1:
        phi -= phi // m
    total += phi
print(total)
