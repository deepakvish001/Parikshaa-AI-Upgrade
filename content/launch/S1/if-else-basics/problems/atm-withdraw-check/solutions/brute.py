# Takes the money out first, then looks at the sign of what is left.
import sys

data = sys.stdin.read().split()
b, w = int(data[0]), int(data[1])
after = b - w
if after < 0:
    print("INSUFFICIENT")
else:
    print(after)
