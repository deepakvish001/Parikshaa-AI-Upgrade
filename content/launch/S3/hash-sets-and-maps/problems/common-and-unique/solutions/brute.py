import sys

# Plainly correct: walk every id of A and B in increasing order, skip an id equal to the one
# before it, and decide its line by scanning both lists.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
a = [int(x) for x in data[2:2 + n]]
b = [int(x) for x in data[2 + n:2 + n + m]]
both, only_a, only_b = [], [], []
prev = None
for x in sorted(a + b):
    if x == prev:
        continue
    prev = x
    in_a = any(y == x for y in a)
    in_b = any(y == x for y in b)
    (both if in_a and in_b else only_a if in_a else only_b).append(x)
for ids in (both, only_a, only_b):
    print(" ".join(map(str, [len(ids)] + ids)))
