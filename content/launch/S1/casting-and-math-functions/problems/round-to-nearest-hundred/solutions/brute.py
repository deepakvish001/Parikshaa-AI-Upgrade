# Finds the hundred just below and the hundred just above, and picks the closer one (the upper one on a tie).
import sys

data = sys.stdin.read().split()
n = int(data[0])
lower = n - n % 100
upper = lower + 100
if n - lower < upper - n:
    print(lower)
else:
    print(upper)
