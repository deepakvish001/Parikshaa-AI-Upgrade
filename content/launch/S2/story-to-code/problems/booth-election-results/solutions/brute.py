import sys

# Brute force: candidate j leads a list if every other candidate k has fewer votes,
# or the same votes and a bigger id. Check every pair. Totals are column sums.
data = sys.stdin.read().split()
b, m = int(data[0]), int(data[1])
rows = [[int(x) for x in data[2 + i * m: 2 + (i + 1) * m]] for i in range(b)]


def leads(a, j):
    return all(a[k] < a[j] or (a[k] == a[j] and k > j) for k in range(len(a)) if k != j)


won = [0] * m
for r in rows:
    for j in range(m):
        if leads(r, j):
            won[j] += 1
totals = [sum(r[j] for r in rows) for j in range(m)]
winner = next(j for j in range(m) if leads(totals, j))
print(winner + 1)
print(" ".join(map(str, won)))
