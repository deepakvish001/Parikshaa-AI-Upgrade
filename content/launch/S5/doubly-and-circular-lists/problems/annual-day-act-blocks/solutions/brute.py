import sys

# Brute force: the running order as a Python list. Find a, b and c by searching, cut the
# block out with slicing, and put it back after c. O(n) per move.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
order = list(range(1, n + 1))
pos = 2
for _ in range(m):
    a, b, c = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    i = order.index(a)
    j = order.index(b)
    block = order[i:j + 1]
    rest = order[:i] + order[j + 1:]
    k = 0 if c == 0 else rest.index(c) + 1
    order = rest[:k] + block + rest[k:]
print(" ".join(map(str, order)))
