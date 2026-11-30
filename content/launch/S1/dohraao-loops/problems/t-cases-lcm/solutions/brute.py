# A different way, with no Euclid: split a and b into prime factors by trial division and take each
# prime to the higher of its 2 powers. About sqrt(10^9) = 31623 steps per case, so it is slow for many cases.
import sys

data = sys.stdin.read().split()
t = int(data[0])
pos = 1
for tc in range(t):
    x = int(data[pos])
    y = int(data[pos + 1])
    pos += 2
    lcm = 1
    d = 2
    while d * d <= max(x, y):
        ea = 0
        while x % d == 0:
            x //= d
            ea += 1
        eb = 0
        while y % d == 0:
            y //= d
            eb += 1
        lcm *= d ** max(ea, eb)
        d += 1
    # what is left of x and of y is 1 or a single prime
    if x > 1:
        lcm *= x
    if y > 1 and y != x:
        lcm *= y
    print(lcm)
