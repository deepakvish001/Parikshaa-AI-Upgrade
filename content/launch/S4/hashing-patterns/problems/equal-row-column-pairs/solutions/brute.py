import sys

# Plainly correct: for every row r and every column c, compare the n codes one by one.
data = sys.stdin.read().split()
n = int(data[0])
g = [[int(data[1 + r * n + c]) for c in range(n)] for r in range(n)]
pairs = 0
for r in range(n):
    for c in range(n):
        if all(g[r][k] == g[k][c] for k in range(n)):
            pairs += 1
print(pairs)
