import sys

MOD = 1000000007
n = int(sys.stdin.read().split()[0])
a = 0
b = 1
i = 0
while i <= n:          # <= runs 1 round too many, so a ends as F(n + 1)
    c = (a + b) % MOD
    a = b
    b = c
    i = i + 1
print(a)
