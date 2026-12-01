import sys
from collections import Counter

# Bug: fixes each group of equal numbers on its own: c students asking for room v go to
# v, v + 1, ..., v + c - 1, costing 0 + 1 + ... + (c - 1). It forgets that those pushed students
# can land on rooms that other students asked for, which pushes them further.
data = sys.stdin.buffer.read().split()
n = int(data[0])
cnt = Counter(int(t) for t in data[1:1 + n])
moves = 0
for v, c in cnt.items():
    moves += c * (c - 1) // 2
print(moves)
