import sys


def gcd_of(a, b):
    # Return the greatest common divisor of a and b.
    # Tip: Euclid's rule, gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    for k in range(t):
        a, b = int(data[1 + 2 * k]), int(data[2 + 2 * k])
        out.append("YES" if gcd_of(a, b) == 1 else "NO")
    sys.stdout.write("\n".join(out) + "\n")


main()
