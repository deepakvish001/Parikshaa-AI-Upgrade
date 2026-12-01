import sys

# Plainly correct: build the set of (rank, name) and the set of (rank, points) for each
# server, and count the common elements. Rank i agrees on both exactly when
# (rank, name, points) is in both full sets.
data = sys.stdin.read().split()
n = int(data[0])
rows_a = [(i, data[1 + 2 * i], int(data[2 + 2 * i])) for i in range(n)]
rows_b = [(i, data[1 + 2 * n + 2 * i], int(data[2 + 2 * n + 2 * i])) for i in range(n)]
names = len({(i, s) for i, s, _ in rows_a} & {(i, s) for i, s, _ in rows_b})
points = len({(i, p) for i, _, p in rows_a} & {(i, p) for i, _, p in rows_b})
both = len(set(rows_a) & set(rows_b))
print(names, points, both)
