# Tries side = 1, 2, 3, ... until side * side reaches a. Only whole numbers, no square root at all.
import sys

data = sys.stdin.read().split()
a = int(data[0])
side = 1
while side * side < a:
    side += 1
print(side)
