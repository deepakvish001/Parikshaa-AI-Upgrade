# No logical operators: nested ifs find out "inside", then a plain if/else flips it.
import sys

data = sys.stdin.read().split()
x, lo, hi = int(data[0]), int(data[1]), int(data[2])
inside = False
if x >= lo:
    if x <= hi:
        inside = True
if inside:
    print("NO")
else:
    print("YES")
