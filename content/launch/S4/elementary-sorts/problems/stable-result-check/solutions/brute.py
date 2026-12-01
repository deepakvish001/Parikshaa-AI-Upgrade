import sys

# Brute force: look at every pair of places x < y in the claimed order, not only neighbours.
# A pair with a larger key first breaks the sort; a pair with equal keys whose record numbers
# are in the wrong order breaks stability. Any sort fault makes the answer NOT_SORTED.
data = sys.stdin.read().split()
n = int(data[0])
key = [0] + [int(data[2 * r - 1]) for r in range(1, n + 1)]
p = [int(x) for x in data[2 * n + 1:3 * n + 1]]
not_sorted = not_stable = False
for x in range(n):
    for y in range(x + 1, n):
        if key[p[x]] > key[p[y]]:
            not_sorted = True
        elif key[p[x]] == key[p[y]] and p[x] > p[y]:
            not_stable = True
if not_sorted:
    print("NO NOT_SORTED")
elif not_stable:
    print("NO NOT_STABLE")
else:
    print("YES")
