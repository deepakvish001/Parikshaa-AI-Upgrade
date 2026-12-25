import sys

data = list(map(int, sys.stdin.read().split()))
n = data[0]
p = [data[1 + 3 * i:4 + 3 * i] for i in range(n)]
a = [c for c, r, e in p if r and e]
b = [c for c, r, e in p if r and not e]
rest = [c for c, r, e in p if not r]
print(len(a), len(a) + len(b))
print(*(a + b + rest))
