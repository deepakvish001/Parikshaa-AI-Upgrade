import sys

# Plainly correct, without sorting: for every different position v, find the nearest different
# position beyond it. Those 2 are neighbours on the road (poles at the same place add a gap of 0).
# The widest of these gaps is the answer; with 1 pole, or all poles at 1 place, it is 0.
data = sys.stdin.read().split()
n = int(data[0])
spots = set(int(x) for x in data[1:1 + n])
best = 0
for v in spots:
    beyond = [w for w in spots if w > v]
    if beyond:
        best = max(best, min(beyond) - v)
print(best)
