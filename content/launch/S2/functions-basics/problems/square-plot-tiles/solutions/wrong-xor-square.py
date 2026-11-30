import sys


# Wrong: writes x ^ 2 for "x squared". In Python (and C++, Java, JavaScript) ^ is bitwise XOR,
# not a power, so 3 ^ 2 is 1, not 9.
def square(x):
    return x ^ 2


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    out.append(str(square(a) + square(b)))
print("\n".join(out))
