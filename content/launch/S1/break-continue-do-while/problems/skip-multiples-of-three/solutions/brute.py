# No % at all: a counter c goes 1, 2, 3 and starts again. When c is 3, the chair is a multiple of 3.
# It is the most literal reading of "every third chair".
import sys

n = int(sys.stdin.read().split()[0])
parts = []
c = 0
for i in range(1, n + 1):
    c += 1
    if c == 3:
        c = 0
    else:
        parts.append(str(i))
print(" ".join(parts))
