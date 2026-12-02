import sys
from math import gcd

# Plainly correct: try every split a + b = n with a <= b, compute the first common beat
# a * b / gcd(a, b), and keep the smallest (the smallest a on a tie). Only for small n.
data = sys.stdin.read().split()
t = int(data[0])
out = []
for c in range(t):
    n = int(data[1 + c])
    best = None
    for a in range(1, n // 2 + 1):
        b = n - a
        beat = a * b // gcd(a, b)
        if best is None or beat < best[0]:
            best = (beat, a, b)
    out.append(f"{best[0]} {best[1]} {best[2]}")
print("\n".join(out))
