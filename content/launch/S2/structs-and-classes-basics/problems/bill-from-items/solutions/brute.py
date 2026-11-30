import sys

# Brute force: make a list of all line costs, add it up, then find the first line whose cost is the biggest.
data = sys.stdin.read().split()
n = int(data[0])
names = [data[1 + 3 * k] for k in range(n)]
costs = [int(data[2 + 3 * k]) * int(data[3 + 3 * k]) for k in range(n)]
top = max(costs)
print(sum(costs))
print(names[costs.index(top)])
