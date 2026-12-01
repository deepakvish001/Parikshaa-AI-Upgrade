import sys

# Brute force: sort the houses; every string lights a block of houses that are next to each other
# in sorted order, and needs the length (last - first) of its block. Try every way to cut the sorted
# row into at most k blocks with a small table:
# best[g][i] = the smallest possible longest block when the first i houses use g strings.
data = sys.stdin.read().split()
t = int(data[0])
p = 1
out = []
INF = float("inf")
for _ in range(t):
    n, k = int(data[p]), int(data[p + 1])
    p += 2
    xs = sorted(int(x) for x in data[p:p + n])
    p += n
    best = [[INF] * (n + 1) for _ in range(k + 1)]
    best[0][0] = 0
    for g in range(1, k + 1):
        for i in range(1, n + 1):
            for j in range(i):
                v = max(best[g - 1][j], xs[i - 1] - xs[j])
                if v < best[g][i]:
                    best[g][i] = v
    out.append(str(min(best[g][n] for g in range(1, k + 1))))
print("\n".join(out))
