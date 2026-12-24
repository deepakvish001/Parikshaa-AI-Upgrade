import sys


def go(i, j):
    if i == 0:
        return j * p
    if j == 0:
        return i * q
    best = min(go(i - 1, j) + q, go(i, j - 1) + p)
    if s[i - 1] == t[j - 1]:
        best = min(best, go(i - 1, j - 1))
    if i > 1 and j > 1 and s[i - 1] == t[j - 2] and s[i - 2] == t[j - 1]:
        best = min(best, go(i - 2, j - 2) + w)
    return best


s, t, p, q, w = sys.stdin.read().split()
p, q, w = int(p), int(q), int(w)
sys.setrecursionlimit(10000)
print(go(len(s), len(t)))
