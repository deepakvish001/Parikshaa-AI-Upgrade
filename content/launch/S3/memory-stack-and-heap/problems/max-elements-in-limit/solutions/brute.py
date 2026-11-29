import sys

# Plainly correct, by a different route: binary search the largest k with k * size <= M * 2^20.
data = sys.stdin.read().split()
t = int(data[0])
sizes = {"char": 1, "int": 4, "long": 8, "double": 8}
lines = []
for q in range(t):
    budget = int(data[1 + 2 * q]) * 1048576
    size = sizes[data[2 + 2 * q]]
    lo, hi = 0, budget + 1          # k = lo fits, k = hi does not
    while hi - lo > 1:
        mid = (lo + hi) // 2
        if mid * size <= budget:
            lo = mid
        else:
            hi = mid
    lines.append(str(lo))
print("\n".join(lines))
