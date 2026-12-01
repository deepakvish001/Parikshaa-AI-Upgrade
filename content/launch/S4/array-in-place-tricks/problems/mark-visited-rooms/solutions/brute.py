import sys

# Plainly correct: walk from room 1 and keep a separate set of visited rooms, plus the order of
# the visits. Stop at the first room that is already in the set.
data = sys.stdin.read().split()
n = int(data[0])
note = [0] + [int(x) for x in data[1:1 + n]]
seen = set()
order = []
r = 1
while r not in seen:
    seen.add(r)
    order.append(r)
    r = note[r]
print(len(order), r)
