import math
import sys

# Plainly correct: Python integers are exact. B is at most 10^18 < 2^64 < 21!, so capping n at 64
# for 2^n and at 21 for n! cannot change any answer, and keeps the numbers small.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for q in range(t):
    n = int(data[1 + 2 * q])
    B = int(data[2 + 2 * q])
    L = len(bin(n)) - 2
    values = [n, n * L, n ** 2, n ** 3, 2 ** min(n, 64), math.factorial(min(n, 21))]
    out.append(" ".join("YES" if v <= B else "NO" for v in values))
print("\n".join(out))
