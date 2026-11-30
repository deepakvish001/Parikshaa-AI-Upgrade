import sys


def gcd_of(a, b):
    # Euclid: gcd(a, b) = gcd(b, a % b), and gcd(a, 0) = a.
    while b != 0:
        r = a % b
        a = b
        b = r
    return a


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    # g is the gcd of the rods read so far. gcd_of(0, x) = x, so 0 is a safe start.
    g = 0
    for k in range(n):
        length = int(data[1 + k])
        g = gcd_of(g, length)  # viz: step
    answer = g
    out = [str(answer)]  # viz: print
    sys.stdout.write("\n".join(out) + "\n")


main()
