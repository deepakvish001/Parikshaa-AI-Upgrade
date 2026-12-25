import sys

M = 998244353
data = list(map(int, sys.stdin.read().split()))
n, s = data[0], data[1]
inv = pow(100, M - 2, M)
sides = [[], []]
for i in range(n):
    x, p = data[2 + 2 * i], data[3 + 2 * i]
    sides[x > s].append((abs(x - s), p * inv % M))
tables = []
for side in sides:
    side.sort(reverse=True)
    no, table = 1, []
    for d, p in side:
        table.append((d, no * p % M))
        no = no * (1 - p) % M
    table.append((0, no))
    tables.append(table)
total = 0
for a, pa in tables[0]:
    for b, pb in tables[1]:
        total = (total + pa * pb * (a + b + (a if a < b else b))) % M
print(total)
