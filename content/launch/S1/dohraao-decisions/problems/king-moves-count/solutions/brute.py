# Tries all 8 directions a king can step in, one by one, and counts the steps
# that land inside the board. Very literal: it is the rule of the king, acted out.
import sys

n, r, c = (int(x) for x in sys.stdin.read().split()[:3])
count = 0
for dr in (-1, 0, 1):
    for dc in (-1, 0, 1):
        if dr == 0 and dc == 0:
            continue
        nr, nc = r + dr, c + dc
        if 1 <= nr <= n and 1 <= nc <= n:
            count += 1
print(count)
