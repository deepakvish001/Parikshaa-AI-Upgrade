import sys

word = sys.stdin.readline().strip()
MOD = 1000000007
n = len(word)
fact = [1] * (n + 1)
for i in range(1, n + 1):
    fact[i] = fact[i - 1] * i % MOD
left = [0] * 26
for ch in word:
    left[ord(ch) - 97] += 1
rank = 1
for i, ch in enumerate(word):
    c = ord(ch) - 97
    rank = (rank + sum(left[:c]) * fact[n - i - 1]) % MOD
    left[c] -= 1
print(rank)
