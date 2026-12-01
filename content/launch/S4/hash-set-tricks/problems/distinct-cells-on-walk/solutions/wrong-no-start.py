import sys

data = sys.stdin.buffer.read().split()
n, s = int(data[0]), data[1].decode()
move = {"U": (0, 1), "D": (0, -1), "L": (-1, 0), "R": (1, 0)}
x, y = 0, 0
# Mistake: the set starts empty, so the post office (0, 0) is counted only if the walk comes back.
seen = set()
for c in s:
    dx, dy = move[c]
    x += dx
    y += dy
    seen.add((x, y))
print(len(seen))
