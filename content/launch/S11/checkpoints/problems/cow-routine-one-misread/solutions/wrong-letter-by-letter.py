import sys


s = sys.stdin.read().split()[0]
n = len(s)
good = []
for p in range(1, n):
    bad = []
    for i in range(n - p):
        if s[i] != s[i + p]:
            bad.append(i)
            if len(bad) > 2:
                break
    if not bad:
        ok = True
    elif len(bad) == 1:
        ok = bad[0] < p or bad[0] + 2 * p >= n
    else:
        ok = len(bad) == 2 and bad[1] - bad[0] == p and s[bad[0]] == s[bad[1] + p]
    if ok:
        good.append(p)
print(good[0], len(good))
