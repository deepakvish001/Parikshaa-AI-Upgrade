import sys

data = sys.stdin.read().split()
n, q = int(data[0]), int(data[1])
shows = [(int(data[2 + 2 * i]), int(data[3 + 2 * i])) for i in range(n)]
out = []
for v in data[2 + 2 * n:2 + 2 * n + q]:
    t = int(v)
    best = -1
    for l, r in shows:
        if l <= t <= r and (best == -1 or r - l + 1 < best):
            best = r - l + 1
    out.append(best)
print("\n".join(map(str, out)))
