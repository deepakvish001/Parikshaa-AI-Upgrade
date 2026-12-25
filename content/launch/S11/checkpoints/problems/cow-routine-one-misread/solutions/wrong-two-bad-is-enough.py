import sys


s = sys.stdin.read().split()[0]
n = len(s)
good = []
limit = n if n <= 3000 else 40
for p in range(1, n):
    bad = 0
    if p < limit:
        for i in range(n - p):
            if s[i] != s[i + p]:
                bad += 1
                if bad > 2:
                    break
    if bad <= 2:
        good.append(p)
print(good[0], len(good))
