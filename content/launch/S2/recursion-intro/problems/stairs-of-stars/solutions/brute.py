import sys

# Brute force: a plain loop, row 1 to row n.
n = int(sys.stdin.read().split()[0])
rows = []
for i in range(1, n + 1):
    rows.append("*" * i)
print("\n".join(rows))
