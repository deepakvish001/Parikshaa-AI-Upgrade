import sys


def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


# Wrong: finds the gcd but divides only the rice side, so the dal side keeps
# its old value and the ratio changes.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    g = gcd_of(a, b)
    out.append(f"{a // g}:{b}")
print("\n".join(out))
