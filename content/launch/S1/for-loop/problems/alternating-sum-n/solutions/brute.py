# Walks the moves one by one like Anbu does: an odd move goes forward, an even move goes back.
# No sign variable at all; it asks "odd or even?" in every round.
import sys

n = int(sys.stdin.read().split()[0])
position = 0
for move in range(1, n + 1):
    if move % 2 == 1:
        position = position + move
    else:
        position = position - move
print(position)
