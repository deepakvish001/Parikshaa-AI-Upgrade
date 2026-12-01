import sys


def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


# Wrong: starts g at the first rod (fine), but the loop stops one rod early,
# so the last rod is never folded into g.
data = sys.stdin.read().split()
n = int(data[0])
g = int(data[1])
for k in range(1, n - 1):
    g = gcd_of(g, int(data[1 + k]))
print(g)
