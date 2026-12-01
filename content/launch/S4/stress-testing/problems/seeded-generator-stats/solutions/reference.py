import sys


def main():
    n, A, C, x, lo, hi = map(int, sys.stdin.read().split())
    M = 2147483647  # 2^31 - 1
    width = hi - lo + 1  # up to 2 * 10^9 + 1: more than a 32-bit int holds
    mn, mx, s = hi, lo, 0
    for i in range(1, n + 1):
        x = (A * x + C) % M  # A * x can reach about 4.6 * 10^18: fine in Python
        v = lo + x % width
        if v < mn:
            mn = v
        if v > mx:
            mx = v
        s += v  # viz: step
    sys.stdout.write(f"{mn} {mx} {s}\n")  # viz: done


main()
