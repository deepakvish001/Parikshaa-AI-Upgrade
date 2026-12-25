import sys
from collections import Counter

data = list(map(int, sys.stdin.read().split()))
n, m = data[0], data[1]
a = Counter(data[2:2 + n])
b = Counter(data[2 + n:2 + n + m])
for rule in (max, min, lambda x, y: max(x - y, 0), lambda x, y: abs(x - y)):
    size = total = 0
    for v in set(a) | set(b):
        c = rule(a[v], b[v])
        size += c
        total += c * v
    print(size, total)
