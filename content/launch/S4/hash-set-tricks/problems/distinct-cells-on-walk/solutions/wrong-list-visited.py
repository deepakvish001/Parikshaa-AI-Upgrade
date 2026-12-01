import sys

data = sys.stdin.buffer.read().split()
n, s = int(data[0]), data[1].decode()
move = {"U": (0, 1), "D": (0, -1), "L": (-1, 0), "R": (1, 0)}
x, y = 0, 0
# Mistake: a list instead of a set. "cell in visited" scans the whole list, so a walk of
# 2 * 10^5 new cells costs about 2 * 10^10 comparisons.
visited = [(0, 0)]
for c in s:
    dx, dy = move[c]
    x += dx
    y += dy
    if (x, y) not in visited:
        visited.append((x, y))
print(len(visited))
