# Fills buses one by one: each new bus takes up to b students, until nobody is left.
import sys

data = sys.stdin.read().split()
s, b = int(data[0]), int(data[1])
left, buses = s, 0
while left > 0:
    left -= b
    buses += 1
print(buses)
