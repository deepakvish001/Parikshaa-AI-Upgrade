import sys

# Plainly correct: keep the exact total of all moves (Python integers have no limit) and
# find its place on the ring by the definition of a remainder: the r in 0..m-1 with
# total - r divisible by m, using floor division.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
total = 0
lines = []
for i in range(n):
    total += int(data[2 + i])
    q = total // m
    r = total - q * m
    assert 0 <= r < m
    lines.append(str(r))
print("\n".join(lines))
