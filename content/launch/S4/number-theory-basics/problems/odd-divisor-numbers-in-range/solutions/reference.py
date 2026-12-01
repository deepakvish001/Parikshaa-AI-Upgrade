import sys
from math import isqrt


def main():
    data = sys.stdin.buffer.read().split()
    q = int(data[0])
    out = []
    for i in range(q):
        l, r = int(data[1 + 2 * i]), int(data[2 + 2 * i])
        # Only perfect squares have an odd number of divisors. The squares 1, 4, ..., s^2
        # that are <= r number isqrt(r); those below l number isqrt(l - 1).
        hi = isqrt(r)  # viz: hi
        lo = isqrt(l - 1)  # viz: lo
        ans = hi - lo
        out.append(ans)  # viz: answer
    sys.stdout.write("\n".join(map(str, out)) + "\n")


main()
