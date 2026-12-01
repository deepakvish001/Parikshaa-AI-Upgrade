import sys

# Wrong: sorts the bags only once, heaviest first, and then mills them as a queue:
# the leftover of a round goes to the BACK of the line. But a leftover can be heavier
# than bags still waiting, so later rounds do not take the two heaviest bags.
from collections import deque

data = sys.stdin.read().split()
n = int(data[0])
q = deque(sorted((int(x) for x in data[1:1 + n]), reverse=True))
rounds = 0
while len(q) >= 2:
    x = q.popleft()
    y = q.popleft()
    rounds += 1
    if x != y:
        q.append(abs(x - y))
print(rounds, q[0] if q else 0)
