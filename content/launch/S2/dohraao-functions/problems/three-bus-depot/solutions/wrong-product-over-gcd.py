import sys


def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


# Wrong: copies the two-number rule lcm = a * b / gcd to three numbers as
# a * b * c / gcd(a, b, c). For 4 6 10 the gcd of all three is 2, so it prints
# 240 / 2 = 120, but the buses meet at 60: each pair shares its own factor.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b, c = (int(x) for x in data[1 + 3 * k: 4 + 3 * k])
    g = gcd_of(gcd_of(a, b), c)
    out.append(str(a * b * c // g))
print("\n".join(out))
