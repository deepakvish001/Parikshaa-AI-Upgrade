import math
import sys

# Plainly correct and independent of the binary search: solve a t^2 + b t = T for the real root
# t* = (-b + sqrt(b^2 + 4 a T)) / (2 a) with exact integer square roots, take a guess next to it,
# then move it with exact integer checks until it is the first whole second that reaches T.
data = sys.stdin.read().split()
a, b, q = int(data[0]), int(data[1]), int(data[2])
out = []
for t_ in data[3:3 + q]:
    T = int(t_)
    t = max(0, (math.isqrt(b * b + 4 * a * T) - b) // (2 * a))
    while t > 0 and a * (t - 1) * (t - 1) + b * (t - 1) >= T:
        t -= 1
    while a * t * t + b * t < T:
        t += 1
    out.append(t)
print("\n".join(map(str, out)))
