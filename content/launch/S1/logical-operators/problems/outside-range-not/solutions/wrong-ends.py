import sys

data = sys.stdin.read().split()
x, lo, hi = int(data[0]), int(data[1]), int(data[2])
if x <= lo or x >= hi:      # the ends lo and hi are inside the stretch, so this should be < and >
    print("YES")
else:
    print("NO")
