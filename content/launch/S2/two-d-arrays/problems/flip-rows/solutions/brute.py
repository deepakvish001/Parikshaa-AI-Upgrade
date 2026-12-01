import sys

# Brute force: use Python slices. g[::-1] lists the rows from the last to the first,
# and row[::-1] reads one row from right to left.
data = sys.stdin.read().split()
n, m = int(data[0]), int(data[1])
g = [[int(data[2 + r * m + c]) for c in range(m)] for r in range(n)]
out = [" ".join(map(str, row)) for row in g[::-1]]
out += [" ".join(map(str, row[::-1])) for row in g]
print("\n".join(out))
