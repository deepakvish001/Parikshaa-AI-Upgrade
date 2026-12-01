import sys

# Plainly correct, O(n^2): for desk 1, 2, ..., n in turn, look along the row for the sheet that
# belongs there, and swap it in if it is not there already. Each swap fixes 1 desk for good.
data = sys.stdin.read().split()
n = int(data[0])
a = [int(x) for x in data[1:1 + n]]
swaps = 0
for d in range(n):
    if a[d] != d + 1:
        p = a.index(d + 1)
        a[d], a[p] = a[p], a[d]
        swaps += 1
print(" ".join(map(str, a)))
print(swaps)
