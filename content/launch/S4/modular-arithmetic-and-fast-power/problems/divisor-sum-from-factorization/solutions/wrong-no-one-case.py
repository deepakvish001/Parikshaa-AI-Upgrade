import sys

# Bug: always uses the formula (b^(e + 1) - 1) / (b - 1). For a prime p with p mod M = 1, b - 1 is
# 0, its "inverse" pow(0, M - 2, M) is 0, and the whole sum of divisors becomes 0.
MOD = 1000000007
data = sys.stdin.buffer.read().split()
m = int(data[0])
cnt, total = 1, 1
for i in range(m):
    p, e = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    cnt = cnt * ((e + 1) % MOD) % MOD
    b = p % MOD
    top = (pow(b, e + 1, MOD) - 1) % MOD
    total = total * (top * pow((b - 1) % MOD, MOD - 2, MOD) % MOD) % MOD
sys.stdout.write(f"{cnt}\n{total}\n")
