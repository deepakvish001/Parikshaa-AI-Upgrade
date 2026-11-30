# Writes down the whole path of every number in a list (x, ..., 1), so its steps are len(path) - 1.
# Then it sorts all (steps, x) pairs: most steps first, and the smaller x first on a tie.
import sys

a, b = (int(t) for t in sys.stdin.read().split()[:2])
pairs = []
for x in range(a, b + 1):
    path = [x]
    while path[-1] != 1:
        v = path[-1]
        path.append(v // 2 if v % 2 == 0 else 3 * v + 1)
    pairs.append((-(len(path) - 1), x))
pairs.sort()
print(pairs[0][1], -pairs[0][0])
