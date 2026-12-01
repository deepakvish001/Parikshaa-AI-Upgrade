import sys

# Plainly correct: for every query, add runs[l], runs[l + 1], ..., runs[r] one by one.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
runs = [int(x) for x in data[2:2 + n]]
pos = 2 + n
for _ in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    total = 0
    for i in range(l, r + 1):
        total += runs[i]
    print(total)
