import sys

# Brute force: follow the rule spot by spot, scanning every kind for the one with the most
# plates left (smaller number on a tie) that differs from the last one placed.
data = sys.stdin.read().split()
n = int(data[0])
left = [int(x) for x in data[1:1 + n]]
total = sum(left)
row = []
prev = -1
for _ in range(total):
    best = -1
    for k in range(n):
        if k != prev and left[k] > 0 and (best < 0 or left[k] > left[best]):
            best = k
    if best < 0:
        row = None
        break
    row.append(best + 1)
    left[best] -= 1
    prev = best
print(-1 if row is None else " ".join(map(str, row)))
