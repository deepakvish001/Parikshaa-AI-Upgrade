# Works out the shared length on each axis by spelling out every way 2 intervals [a1, a2] and [b1, b2]
# can sit on a line: apart or touching, one inside the other, or crossing from the left or the right.
# No min or max is used, so it is an independent check of the formula.
import sys


def shared(a1, a2, b1, b2):
    if a2 <= b1 or b2 <= a1:          # apart, or touching at one point
        return 0
    if b1 <= a1 and a2 <= b2:         # a inside b
        return a2 - a1
    if a1 <= b1 and b2 <= a2:         # b inside a
        return b2 - b1
    if a1 < b1:                       # a starts first and b sticks out on the right
        return a2 - b1
    return b2 - a1                    # b starts first and a sticks out on the right


v = [int(x) for x in sys.stdin.read().split()[:8]]
x1, y1, x2, y2, x3, y3, x4, y4 = v
print(shared(x1, x2, x3, x4) * shared(y1, y2, y3, y4))
