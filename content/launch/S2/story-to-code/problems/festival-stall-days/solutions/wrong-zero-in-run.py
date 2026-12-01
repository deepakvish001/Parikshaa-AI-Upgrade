import sys

# Wrong: treats a day with profit 0 as a profit day (>= 0), so a break-even day joins the run.
data = sys.stdin.read().split()
n = int(data[0])
cost = [int(x) for x in data[1:1 + n]]
earn = [int(x) for x in data[1 + n:1 + 2 * n]]
profit = [earn[i] - cost[i] for i in range(n)]
best = 0
for i in range(1, n):
    if profit[i] > profit[best]:
        best = i
longest, run = 0, 0
for x in profit:
    run = run + 1 if x >= 0 else 0
    longest = max(longest, run)
print(sum(profit), best + 1, longest)
