import sys


def gcd_of(a, b):
    while b != 0:
        a, b = b, a % b
    return a


# Wrong: uses / instead of //. In Python, / always gives a float, so 12 18 prints
# "6 36.0", and for big values the float also loses the last digits.
def lcm_of(a, b):
    return a * b / gcd_of(a, b)


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    out.append(f"{gcd_of(a, b)} {lcm_of(a, b)}")
print("\n".join(out))
