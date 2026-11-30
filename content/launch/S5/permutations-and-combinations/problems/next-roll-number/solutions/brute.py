import sys
from itertools import permutations

# Brute force (n <= 8 only): list every different order of the values, sort them, and find
# the one right after the given order. If the given order is the last one, wrap to the first.
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n = int(data[pos])
    a = tuple(int(x) for x in data[pos + 1:pos + 1 + n])
    pos += 1 + n
    orders = sorted(set(permutations(a)))
    k = orders.index(a)
    if k + 1 < len(orders):
        out.append("next " + " ".join(map(str, orders[k + 1])))
    else:
        out.append("wrapped " + " ".join(map(str, orders[0])))
print("\n".join(out))
