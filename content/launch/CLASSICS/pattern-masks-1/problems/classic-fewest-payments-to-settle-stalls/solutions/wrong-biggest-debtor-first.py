import sys


data = [int(t) for t in sys.stdin.read().split()]
balance = [0] * (data[0] + 1)
for i in range(2, 2 + 3 * data[1], 3):
    a, b, x = data[i : i + 3]
    balance[a] += x
    balance[b] -= x
used = 0
while any(balance):
    hi = max(range(len(balance)), key=lambda i: balance[i])
    lo = min(range(len(balance)), key=lambda i: balance[i])
    amount = min(balance[hi], -balance[lo])
    balance[hi] -= amount
    balance[lo] += amount
    used += 1
print(used)
