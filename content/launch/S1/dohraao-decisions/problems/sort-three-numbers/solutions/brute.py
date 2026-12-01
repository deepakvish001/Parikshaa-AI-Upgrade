# Tries all 6 orders of the 3 numbers, one by one, and prints the first order that
# never goes down from left to right.
import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])
orders = [(a, b, c), (a, c, b), (b, a, c), (b, c, a), (c, a, b), (c, b, a)]
for x, y, z in orders:
    if x <= y and y <= z:
        print(x, y, z)
        break
