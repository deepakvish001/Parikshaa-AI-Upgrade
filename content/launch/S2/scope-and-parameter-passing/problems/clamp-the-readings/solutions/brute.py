import sys

# Brute force: the clamped reading is always the middle one of lo, reading and hi.
# Sort those three numbers for every reading and keep the middle one, in a new list.
data = sys.stdin.read().split()
n, lo, hi = int(data[0]), int(data[1]), int(data[2])
readings = [int(x) for x in data[3:3 + n]]
result = []
for r in readings:
    trio = sorted([lo, r, hi])
    result.append(trio[1])
print(" ".join(map(str, result)))
