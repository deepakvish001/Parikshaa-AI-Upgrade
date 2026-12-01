import sys

# Bug: forgets to sort. It slides the window of k over the students in the order they were measured,
# so it only tries teams of k students who stood next to each other in the queue.
data = sys.stdin.read().split()
n, k = int(data[0]), int(data[1])
h = [int(x) for x in data[2:2 + n]]
best = None
for i in range(n - k + 1):
    team = h[i:i + k]
    diff = max(team) - min(team)
    if best is None or diff < best:
        best = diff
print(best)
