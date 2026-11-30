import sys

# Brute force: the best day is the first day that no other day beats; the longest run
# tries every start day and walks forward while the profit stays above 0.
data = sys.stdin.read().split()
n = int(data[0])
cost = [int(x) for x in data[1:1 + n]]
earn = [int(x) for x in data[1 + n:1 + 2 * n]]
profit = [earn[i] - cost[i] for i in range(n)]
total = sum(profit)
day = next(i for i in range(n) if all(profit[j] <= profit[i] for j in range(n)))
longest = 0
for s in range(n):
    e = s
    while e < n and profit[e] > 0:
        e += 1
    longest = max(longest, e - s)
print(total, day + 1, longest)
