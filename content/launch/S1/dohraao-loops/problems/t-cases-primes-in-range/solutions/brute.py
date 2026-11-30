# For every number it counts ALL its divisors (in pairs d and x / d, up to the square root,
# with no early stop), and calls the number prime when it has exactly 2 divisors.
# Slower than stopping at the first divisor, but it follows the definition word for word.
import sys

data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for _ in range(t):
    a, b = int(data[pos]), int(data[pos + 1])
    pos += 2
    primes = 0
    for x in range(a, b + 1):
        divisors = 0
        d = 1
        while d * d <= x:
            if x % d == 0:
                divisors += 1 if d * d == x else 2
            d += 1
        if divisors == 2:
            primes += 1
    print(primes)
