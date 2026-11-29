import sys

# Plainly correct and independent of the reference: split n into prime powers p^e by trial division,
# then the number of divisors is the product of (e + 1).
n = int(sys.stdin.read().split()[0])
answer = 1
p = 2
while p * p <= n:
    e = 0
    while n % p == 0:
        n //= p
        e += 1
    answer *= e + 1
    p += 1
if n > 1:
    answer *= 2
print(answer)
