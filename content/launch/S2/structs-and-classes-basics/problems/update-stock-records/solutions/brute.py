import sys

# Brute force: keep two plain lists, codes and quantities, and for every update
# search the code with list.index(). Same rule: skip an update that would go below 0.
data = sys.stdin.read().split()
n = int(data[0])
codes = data[1:1 + 2 * n:2]
qty = [int(x) for x in data[2:2 + 2 * n:2]]
m = int(data[1 + 2 * n])
for k in range(m):
    code = data[2 + 2 * n + 2 * k]
    delta = int(data[3 + 2 * n + 2 * k])
    j = codes.index(code)
    if qty[j] + delta >= 0:
        qty[j] += delta
for c, q in zip(codes, qty):
    print(c, q)
