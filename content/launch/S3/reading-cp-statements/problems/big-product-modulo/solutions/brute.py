import sys

# Plainly correct: the exact product and the exact sum over every pair i < j with
# Python's big integers, then 1 % M at the end (Python's % gives a value in [0, M)).
M = 10**9 + 7
data = sys.stdin.read().split()
t = int(data[0])
pos = 1
lines = []
for _ in range(t):
    n = int(data[pos])
    a = [int(x) for x in data[pos + 1:pos + 1 + n]]
    pos += 1 + n
    prod = 1
    for x in a:
        prod *= x
    pairs = 0
    for i in range(n):
        for j in range(i + 1, n):
            pairs += a[i] * a[j]
    lines.append(f"{prod % M} {pairs % M}")
print("\n".join(lines))
