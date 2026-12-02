import sys

# Plainly correct: for every start l, extend the stretch with a running OR and add it up.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
total = 0
for l in range(n):
    cur = 0
    for r in range(l, n):
        cur |= a[r]
        total += cur
print(total)
