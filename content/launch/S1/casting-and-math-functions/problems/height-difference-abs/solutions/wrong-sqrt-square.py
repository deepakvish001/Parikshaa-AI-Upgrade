import math
import sys

data = sys.stdin.read().split()
a, b = int(data[0]), int(data[1])
print(math.sqrt((a - b) * (a - b)))     # right size, but sqrt gives a double, so it prints 7.0
