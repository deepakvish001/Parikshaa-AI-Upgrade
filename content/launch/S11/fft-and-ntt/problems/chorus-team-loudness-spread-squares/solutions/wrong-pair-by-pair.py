import sys


MOD = 998244353
data = list(map(int, sys.stdin.read().split()))
n = data[0]
a = sorted(data[1:])
by_distance = [0] * n
for i in range(n):
    for j in range(i + 1, n):
        by_distance[j - i] += (a[j] - a[i]) ** 2
fact = [1] * (n + 1)
for i in range(1, n + 1):
    fact[i] = fact[i - 1] * i % MOD
out = [0] * n
for k in range(2, n + 1):
    for d in range(k - 1, n):
        out[k - 1] += by_distance[d] * fact[d - 1] * pow(fact[k - 2] * fact[d - k + 1], -1, MOD)
    out[k - 1] %= MOD
print(*out)
