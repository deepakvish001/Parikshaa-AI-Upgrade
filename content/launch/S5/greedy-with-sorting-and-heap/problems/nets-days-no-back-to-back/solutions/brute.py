import sys

# Brute force: dynamic programming over the days.
# best[j][0] = the largest total with j days picked so far and today NOT picked,
# best[j][1] = the same with today picked. O(n * k), fine for small tests.


def best_points(a, k):
    NEG = float("-inf")
    best = [[NEG, NEG] for _ in range(k + 1)]
    best[0][0] = 0
    for x in a:
        nxt = [[NEG, NEG] for _ in range(k + 1)]
        for j in range(k + 1):
            nxt[j][0] = max(best[j][0], best[j][1])
            if j > 0 and best[j - 1][0] > NEG:
                nxt[j][1] = best[j - 1][0] + x
        best = nxt
    return max(best[k])


data = sys.stdin.read().split()
t = int(data[0])
pos = 1
out = []
for _ in range(t):
    n, k = int(data[pos]), int(data[pos + 1])
    pos += 2
    a = [int(x) for x in data[pos:pos + n]]
    pos += n
    out.append(str(best_points(a, k)))
print("\n".join(out))
