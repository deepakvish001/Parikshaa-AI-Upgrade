import sys

# Plainly correct: for each asked weight, look at every chain and keep the heaviest one <= x and the
# lightest one >= x.
data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
a = [int(v) for v in data[2:2 + n]]
out = []
for t in range(q):
    x = int(data[2 + n + t])
    below = [v for v in a if v <= x]
    above = [v for v in a if v >= x]
    out.append(f"{max(below) if below else -1} {min(above) if above else -1}")
print("\n".join(out))
