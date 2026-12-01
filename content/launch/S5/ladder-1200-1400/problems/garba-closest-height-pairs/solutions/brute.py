import sys

data = sys.stdin.read().split()
n = int(data[0])
h = [int(x) for x in data[1:1 + n]]
row = list(range(n))
out = []
while len(row) >= 2:
    best = None
    for j in range(len(row) - 1):
        d = abs(h[row[j + 1]] - h[row[j]])
        if best is None or d < best[0]:
            best = (d, j)
    j = best[1]
    out.append(f"{row[j] + 1} {row[j + 1] + 1}")
    del row[j:j + 2]
print("\n".join(out))
