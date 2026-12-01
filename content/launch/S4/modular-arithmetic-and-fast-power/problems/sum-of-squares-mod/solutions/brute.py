import sys

# Plainly correct: the exact sum n(n + 1)(2n + 1) / 6 as a Python big integer (exact division,
# no remainder yet), then its remainder. Python integers have no size limit.
data = sys.stdin.read().split()
q = int(data[0])
M = 1000000007
lines = []
for i in range(q):
    n = int(data[1 + i])
    exact = n * (n + 1) * (2 * n + 1) // 6
    lines.append(str(exact % M))
print("\n".join(lines))
