import math
import sys

data = sys.stdin.read().split()
r = int(data[0])   # the radius of the wall is already read

# yahan likho: loop x from -r to r, and inside it y from -r to r; count the point when x * x + y * y <= r * r; print the count (in Python, for big r, work out each column's y range with a whole square root instead of the inner loop)
