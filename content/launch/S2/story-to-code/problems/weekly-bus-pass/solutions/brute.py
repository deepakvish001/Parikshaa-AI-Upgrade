import sys

# Brute force: try every plan (pass or tickets for each week), keep the cheapest,
# and among the cheapest plans the one with the fewest passes. Only for a few weeks.
data = sys.stdin.read().split()
n, c, p = int(data[0]), int(data[1]), int(data[2])
trips = [int(x) for x in data[3:3 + n]]
weeks = [trips[i:i + 7] for i in range(0, n, 7)]
best = None
for mask in range(1 << len(weeks)):
    cost, passes = 0, 0
    for w in range(len(weeks)):
        if mask >> w & 1:
            cost += p
            passes += 1
        else:
            cost += c * sum(weeks[w])
    if best is None or (cost, passes) < best:
        best = (cost, passes)
print(best[0], best[1])
