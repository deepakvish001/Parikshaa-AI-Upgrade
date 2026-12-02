import sys

# Plainly correct: compute the OR of every stretch l..r and put it in a set.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
seen = set()
for l in range(n):
    acc = 0
    for r in range(l, n):
        acc |= a[r]
        seen.add(acc)
print(len(seen))
