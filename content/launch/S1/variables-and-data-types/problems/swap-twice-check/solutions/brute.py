# Never changes a box: prints the 3 lines straight from the input, in the order the ends hold them.
import sys

data = sys.stdin.read().split()
x, y = data[0], data[1]
print(x + " " + y)
print(y + " " + x)
print(x + " " + y)
