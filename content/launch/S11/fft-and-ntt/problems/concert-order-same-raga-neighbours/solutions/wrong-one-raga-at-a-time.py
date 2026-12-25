import sys


MOD = 998244353
data = list(map(int, sys.stdin.read().split()))
counts = data[1:]
n = sum(counts)
fact = [1] * (n + 1)
for i in range(1, n + 1):
    fact[i] = fact[i - 1] * i % MOD
inv = [pow(f, MOD - 2, MOD) for f in fact]
blocks = [1]
for c in counts:
    poly = [fact[c - 1] * inv[b - 1] * inv[c - b] % MOD * inv[b] % MOD for b in range(1, c + 1)]
    grown = [0] * (len(blocks) + c)
    for i, x in enumerate(blocks):
        for j, y in enumerate(poly):
            grown[i + j + 1] = (grown[i + j + 1] + x * y) % MOD
    blocks = grown
answer = []
for k in range(n):
    total = 0
    for j in range(k, n):
        term = blocks[n - j] * fact[n - j] % MOD * fact[j] % MOD * inv[k] % MOD * inv[j - k] % MOD
        total += term if (j - k) % 2 == 0 else -term
    answer.append(total % MOD)
print(*answer)
