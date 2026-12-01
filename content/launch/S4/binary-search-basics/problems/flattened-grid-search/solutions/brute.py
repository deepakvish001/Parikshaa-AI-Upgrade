import sys

# Plainly correct: for each asked code, look at every slot of every shelf until it is found.
data = sys.stdin.read().split()
n, m, q = int(data[0]), int(data[1]), int(data[2])
g = [[int(data[3 + r * m + c]) for c in range(m)] for r in range(n)]
out = []
for j in range(q):
    x = int(data[3 + n * m + j])
    ans = "-1"
    for r in range(n):
        for c in range(m):
            if g[r][c] == x:
                ans = f"{r + 1} {c + 1}"
        if ans != "-1":
            break
    out.append(ans)
print("\n".join(out))
