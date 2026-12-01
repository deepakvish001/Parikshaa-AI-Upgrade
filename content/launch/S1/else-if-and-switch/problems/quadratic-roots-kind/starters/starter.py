import sys

data = sys.stdin.read().split()
a, b, c = int(data[0]), int(data[1]), int(data[2])   # a, b and c are already read

# yahan likho: find the discriminant b*b - 4*a*c, then use an else-if ladder to print TWO, ONE or NONE
