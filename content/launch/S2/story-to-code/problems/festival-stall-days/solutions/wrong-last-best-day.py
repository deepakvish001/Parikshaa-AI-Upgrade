import sys

# Wrong: moves the best day on >=, so on a tie it reports the last best day, not the first.
data = sys.stdin.read().split()
n = int(data[0])
cost = [int(x) for x in data[1:1 + n]]
earn = [int(x) for x in data[1 + n:1 + 2 * n]]
profit = [earn[i] - cost[i] for i in range(n)]
best = 0
for i in range(1, n):
    if profit[i] >= profit[best]:
        best = i
longest, run = 0, 0
for x in profit:
    run = run + 1 if x > 0 else 0
    longest = max(longest, run)
print(sum(profit), best + 1, longest)
