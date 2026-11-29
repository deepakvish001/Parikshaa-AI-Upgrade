import sys


def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


# Wrong: divides the floor area a * b by the side, not by the tile area side * side.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    side = gcd_of(a, b)
    out.append(f"{side} {a * b // side}")
print("\n".join(out))
