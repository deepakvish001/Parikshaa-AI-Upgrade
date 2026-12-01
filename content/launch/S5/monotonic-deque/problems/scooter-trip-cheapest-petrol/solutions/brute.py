# A different, slow idea to check the formula: a DP over (km, litres in the tank).
# best[f] = the cheapest cost to stand at the current km with f litres. At each pump buy any amount
# (keeping f <= k), then drive one km (f >= 1 needed). O(n * k * k): only for small tests.
import sys

data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
c = [int(v) for v in data[2:2 + n]]
INF = float("inf")
best = [INF] * (k + 1)
best[0] = 0
for t in range(n):
    # buy at pump t: best[f] = min over g <= f of best[g] + (f - g) * c[t]
    nb = [INF] * (k + 1)
    run = INF
    for f in range(k + 1):
        run = min(run + c[t], best[f])
        nb[f] = run
    # drive one km
    best = [nb[f + 1] for f in range(k)] + [INF]
print(min(best))
