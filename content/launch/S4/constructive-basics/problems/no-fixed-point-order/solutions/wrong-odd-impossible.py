import sys

# Mistake: builds the plan from neighbour swaps (2 1 4 3 ...) and, seeing that odd n leaves 1
# student over, decides that odd n is impossible and prints -1. But n = 3 has 2 3 1.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(1, t + 1):
    n = int(data[c])
    if n % 2 == 1:
        out.append("-1")
    else:
        p = []
        for i in range(1, n + 1, 2):
            p += [i + 1, i]
        out.append(" ".join(map(str, p)))
print("\n".join(out))
