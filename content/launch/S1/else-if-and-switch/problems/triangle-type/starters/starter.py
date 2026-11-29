import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])   # the 3 sides are already read

# yahan likho: first check that the sides make a triangle, then use an else-if ladder to print INVALID, EQUILATERAL, ISOSCELES or SCALENE
