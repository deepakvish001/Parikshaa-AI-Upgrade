# Puts the 3 numbers in order from small to large and takes the one in the middle.
import sys

data = sys.stdin.read().split()
v = sorted([int(data[0]), int(data[1]), int(data[2])])
print(v[1])
