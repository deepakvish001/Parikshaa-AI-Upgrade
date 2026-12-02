import sys

# Plainly correct: each prime p with exponent e gives e + 1 choices of power, and the sum
# 1 + p + p^2 + ... + p^e, added 1 term at a time.
MOD = 1000000007
data = sys.stdin.read().split()
m = int(data[0])
cnt, total = 1, 1
for i in range(m):
    p, e = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    cnt = cnt * (e + 1) % MOD
    s, power = 0, 1
    for _ in range(e + 1):
        s = (s + power) % MOD
        power = power * p % MOD
    total = total * s % MOD
print(cnt)
print(total)
