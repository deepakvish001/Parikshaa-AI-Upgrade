import sys


def gcd_of(a, b):
    # Return the greatest common divisor of a and b.
    # Tip: Euclid's rule, gcd(a, b) = gcd(b, a % b) and gcd(a, 0) = a.
    # TODO: your code here
    return 1


def main():
    data = sys.stdin.buffer.read().split()
    t = int(data[0])
    out = []
    pos = 1
    for _ in range(t):
        a, b = int(data[pos]), int(data[pos + 1])
        pos += 2
        side = gcd_of(a, b)
        count = (a // side) * (b // side)
        out.append(f"{side} {count}")
    sys.stdout.write("\n".join(out) + "\n")


main()
