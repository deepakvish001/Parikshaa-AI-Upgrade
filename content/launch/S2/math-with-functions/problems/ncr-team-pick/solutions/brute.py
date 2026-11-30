import sys

# Brute force: the factorial formula n! / (r! * (n - r)!).
# Python integers never overflow, so this is correct here (it is not in C++ or Java).
def factorial(x):
    result = 1
    for k in range(2, x + 1):
        result *= k
    return result


data = sys.stdin.read().split()
t = int(data[0])
out = []
for k in range(t):
    n, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    out.append(str(factorial(n) // (factorial(r) * factorial(n - r))))
print("\n".join(out))
