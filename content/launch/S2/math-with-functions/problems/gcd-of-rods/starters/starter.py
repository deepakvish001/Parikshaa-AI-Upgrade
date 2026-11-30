import sys


def gcd_of(a, b):
    # Return the gcd of a and b with Euclid: gcd(a, b) = gcd(b, a % b), gcd(a, 0) = a.
    # TODO: your code here
    return 0


def main():
    data = sys.stdin.buffer.read().split()
    n = int(data[0])
    g = 0  # the gcd of the rods read so far
    for k in range(n):
        length = int(data[1 + k])
        # TODO: update g with this rod, using gcd_of
    sys.stdout.write(str(g) + "\n")


main()
