import sys
from math import isqrt

# Bug: a formula without a check. a and b are the roots of z^2 - q z + x, so it takes
# a = (q - sqrt(q^2 - 4x)) / 2 and prints it whenever q^2 - 4x >= 0. It never checks that
# the square root is exact or that b <= 100: x = 6, p = 12 gives "1 5" (area 5, not 6),
# and x = 150, p = 302 gives "1 150", a side longer than 100.
def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    pos = 1
    out = []
    for _ in range(t):
        x, p = int(data[pos]), int(data[pos + 1])
        pos += 2
        if p % 2 == 1:
            out.append("-1")
            continue
        q = p // 2
        d = q * q - 4 * x
        if d < 0:
            out.append("-1")
            continue
        a = (q - isqrt(d)) // 2
        out.append(f"{a} {q - a}")
    print("\n".join(out))


main()
