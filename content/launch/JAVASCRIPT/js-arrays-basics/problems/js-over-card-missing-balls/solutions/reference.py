import sys
t = list(map(int, sys.stdin.read().split()))
n, k = t[0], t[1]
have = {t[2 + 2 * i]: t[3 + 2 * i] for i in range(k)}
print(n)
print(" ".join(str(have[b]) if b in have else "-" for b in range(1, n + 1)))
