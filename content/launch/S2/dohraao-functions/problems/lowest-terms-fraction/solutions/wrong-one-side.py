import sys


def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


# Wrong: divides only the top by the gcd and prints the bottom as it was,
# so 84/36 becomes 7/36 instead of 7/3.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    p, q = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    g = gcd_of(p, q)
    out.append(f"{p // g}/{q}")
print("\n".join(out))
