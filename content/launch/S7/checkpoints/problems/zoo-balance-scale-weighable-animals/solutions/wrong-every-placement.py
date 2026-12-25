import itertools
import sys

data = list(map(int, sys.stdin.read().split()))
found = set()
for signs in itertools.product((-1, 0, 1), repeat=data[0]):
    d = sum(s * w for s, w in zip(signs, data[1:]))
    if d > 0:
        found.add(d)
print(len(found))
