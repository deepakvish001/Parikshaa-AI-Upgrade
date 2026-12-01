import sys

# Brute force: build the whole transpose t (t[j][i] = g[i][j]) and compare it with g cell by cell.
data = sys.stdin.read().split()
n = int(data[0])
g = [[int(x) for x in data[1 + i * n:1 + (i + 1) * n]] for i in range(n)]
t = [[0] * n for _ in range(n)]
for i in range(n):
    for j in range(n):
        t[j][i] = g[i][j]
same = True
for i in range(n):
    for j in range(n):
        if t[i][j] != g[i][j]:
            same = False
print("YES" if same else "NO")
