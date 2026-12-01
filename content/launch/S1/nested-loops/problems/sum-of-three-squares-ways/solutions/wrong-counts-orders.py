import math
import sys

n = int(sys.stdin.read().split()[0])
ways = 0
a = 0
while a * a <= n:
    b = 0                                    # b starts at 0, not at a: (1, 5, 1) and (5, 1, 1) count too
    while a * a + b * b <= n:
        rest = n - a * a - b * b
        c = int(math.sqrt(rest))
        while c * c > rest:
            c -= 1
        while (c + 1) * (c + 1) <= rest:
            c += 1
        if c * c == rest:
            ways += 1
        b += 1
    a += 1
print(ways)
