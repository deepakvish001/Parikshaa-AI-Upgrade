# Finds the full bags first, then subtracts the rice they used, instead of using %.
# It must agree with g % b, because (g // b) * b + g % b == g.
import sys

data = sys.stdin.read().split()
g, b = int(data[0]), int(data[1])
bags = g // b
used = bags * b
loose = g - used
assert 0 <= loose < b
print(str(bags) + " " + str(loose))
