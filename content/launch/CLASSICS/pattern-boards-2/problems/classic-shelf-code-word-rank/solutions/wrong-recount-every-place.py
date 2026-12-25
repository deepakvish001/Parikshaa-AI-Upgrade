import sys

word = sys.stdin.readline().strip()
MOD = 1000000007
n = len(word)
inv = [0, 1] + [0] * n
for i in range(2, n + 1):
    inv[i] = (MOD - MOD // i) * inv[MOD % i] % MOD
rank = 1
for i, ch in enumerate(word):
    left = [0] * 26
    ways = 1
    for j in range(i, n):
        c = ord(word[j]) - 97
        left[c] += 1
        ways = ways * (j - i + 1) % MOD * inv[left[c]] % MOD
    smaller = sum(left[:ord(ch) - 97])
    rank = (rank + ways * smaller % MOD * inv[n - i]) % MOD
print(rank)
